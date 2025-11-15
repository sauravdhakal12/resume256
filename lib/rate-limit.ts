import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

/**
 * Rate limiting configurations based on security audit recommendations
 *
 * Limits:
 * - Resume CRUD: 60 requests per minute per user (increased from 30)
 * - PDF Generation: 20 requests per minute per IP (increased from 5 for testing)
 * - Public API: 1000 requests per hour per IP (dev), 1000 requests per hour (production, increased from 500)
 * - Share Link Creation: 30 per hour per user (increased from 10)
 * - View Tracking: 50 requests per minute per IP (increased from 20)
 *
 * Analytics:
 * - Enabled only for PDF generation (to monitor abuse patterns)
 * - Disabled for other endpoints to reduce Redis storage costs
 */

// Resume CRUD rate limiter: 60 requests per minute (increased from 30)
// Analytics disabled to reduce Redis storage costs
export const resumeRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, '1 m'),
  analytics: false,
  prefix: 'ratelimit:resume',
});

// PDF generation rate limiter: 20 requests per minute (increased from 5 for testing)
// Analytics enabled to monitor abuse patterns
export const pdfRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(20, '1 m'),
  analytics: true,
  prefix: 'ratelimit:pdf',
});

// Public API rate limiter: 1000 requests per hour in both dev and production (increased from 500)
// Higher limit to avoid hitting rate limits during testing and normal usage
// Analytics disabled to reduce Redis storage costs
export const publicApiRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(1000, '1 h'),
  analytics: false,
  prefix: 'ratelimit:public',
});

// Share link creation rate limiter: 30 per hour (increased from 10)
// Analytics disabled to reduce Redis storage costs
export const shareLinkRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(30, '1 h'),
  analytics: false,
  prefix: 'ratelimit:sharelink',
});

// View tracking rate limiter: 50 requests per minute (increased from 20)
// Analytics disabled to reduce Redis storage costs
export const viewTrackingRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(50, '1 m'),
  analytics: false,
  prefix: 'ratelimit:view',
});

/**
 * Helper function to get client identifier (IP address or user ID)
 */
export function getClientIdentifier(request: Request, userId?: string): string {
  // Prefer user ID for authenticated requests
  if (userId) {
    return `user:${userId}`;
  }

  // Fall back to IP address
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';
  return `ip:${ip}`;
}

/**
 * Helper function to format rate limit error message with wait time
 */
export function formatRateLimitError(resetTimestamp: number): string {
  const waitSeconds = Math.ceil((resetTimestamp - Date.now()) / 1000);

  if (waitSeconds < 60) {
    return `Rate limit: Wait ${waitSeconds} sec`;
  } else {
    const waitMinutes = Math.ceil(waitSeconds / 60);
    return `Rate limit: Wait ${waitMinutes} min`;
  }
}

