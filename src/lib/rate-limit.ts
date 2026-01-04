import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Check if Redis is configured
const isRedisConfigured =
  process.env.UPSTASH_REDIS_REST_URL &&
  process.env.UPSTASH_REDIS_REST_TOKEN;

// Safety check: Redis is REQUIRED in production
// Only enforce at runtime (VERCEL_ENV=production), not during builds
if (!isRedisConfigured && process.env.VERCEL_ENV === 'production') {
  throw new Error(
    'UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN must be set in production. ' +
    'Rate limiting is required to prevent API abuse.'
  );
}

// Log warning in development if Redis is not configured
if (!isRedisConfigured) {
  console.warn(
    '⚠️  Upstash Redis not configured - using mock rate limiter (allows all requests).\n' +
    '   This is OK for development, but Redis is REQUIRED for production.\n' +
    '   Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to enable rate limiting.'
  );
}

// Initialize Redis client only if configured
// Exported for use in other parts of the application (e.g., session storage)
export const redis = isRedisConfigured
  ? new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  })
  : null;

// Mock rate limiter for development without Redis
// Always returns success to allow all requests
const createMockRateLimit = () => ({
  limit: async () => ({
    success: true,
    limit: 999,
    remaining: 999,
    reset: Date.now() + 60000,
    pending: Promise.resolve(),
  }),
});

/**
 * Rate limiting configurations based on security audit recommendations
 *
 * Limits:
 * - Resume CRUD: 30 requests per minute per user
 * - PDF Generation: 5 requests per minute per IP (expensive operation)
 * - PDF Render API: 50 requests per hour per IP (data fetch for PDF rendering)
 * - Public API: 1000 requests per hour per IP (dev), 100 requests per hour (production)
 * - Share Link Creation: 10 per hour per user
 * - View Tracking: 20 requests per minute per IP (prevent view count inflation)
 * - AI Enhancement: 30 requests per hour per user (Gemini API calls)
 * - Feedback Submission: 5 per hour per user (prevent spam)
 * - Access Request: 3 per hour per IP (prevent email spam and abuse)
 *
 * Analytics:
 * - Enabled for PDF generation, feedback, and access requests (to monitor abuse patterns)
 * - Disabled for other endpoints to reduce Redis storage costs
 */

// Resume CRUD rate limiter: 30 requests per minute
// Analytics disabled to reduce Redis storage costs
export const resumeRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(30, '1 m'),
    analytics: false,
    prefix: 'ratelimit:resume',
  })
  : createMockRateLimit();

// PDF generation rate limiter: 5 requests per minute (expensive!)
// Analytics enabled to monitor abuse patterns
export const pdfRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'ratelimit:pdf',
  })
  : createMockRateLimit();

// PDF render API rate limiter: 50 requests per hour
// Used by /api/pdf-render/[token] for fetching resume data for PDF generation
// Analytics disabled to reduce Redis storage costs
export const pdfRenderApiRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(50, '1 h'),
    analytics: false,
    prefix: 'ratelimit:pdf-render-api',
  })
  : createMockRateLimit();

// Public API rate limiter: 1000 requests per hour in dev, 100 in production
// Higher limit in development to avoid hitting rate limits during testing
// Analytics disabled to reduce Redis storage costs
export const publicApiRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      process.env.NODE_ENV === 'development' ? 1000 : 500,
      '1 h'
    ),
    analytics: false,
    prefix: 'ratelimit:public',
  })
  : createMockRateLimit();

// Share link creation rate limiter: 10 per hour
// Analytics disabled to reduce Redis storage costs
export const shareLinkRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, '1 h'),
    analytics: false,
    prefix: 'ratelimit:sharelink',
  })
  : createMockRateLimit();

// View tracking rate limiter: 20 requests per minute
// Analytics disabled to reduce Redis storage costs
export const viewTrackingRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, '1 m'),
    analytics: false,
    prefix: 'ratelimit:view',
  })
  : createMockRateLimit();

// AI enhancement rate limiter: 30 requests per hour
// Analytics disabled to reduce Redis storage costs
export const aiRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(30, '1 h'),
    analytics: false,
    prefix: 'ratelimit:ai',
  })
  : createMockRateLimit();

// Feedback submission rate limiter: 5 per hour
// Analytics enabled to monitor spam/abuse patterns
export const feedbackRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 h'),
    analytics: true,
    prefix: 'ratelimit:feedback',
  })
  : createMockRateLimit();

// Access request rate limiter: 3 per hour per IP
// Analytics enabled to monitor spam/abuse patterns
// Stricter than feedback since legitimate users only need to request access once
export const accessRequestRateLimit = redis
  ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, '1 h'),
    analytics: true,
    prefix: 'ratelimit:access',
  })
  : createMockRateLimit();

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

