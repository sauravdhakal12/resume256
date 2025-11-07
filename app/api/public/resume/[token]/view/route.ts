import { NextRequest, NextResponse } from 'next/server';
import { ResumeDatabase } from '@/lib/db/client';
import { viewTrackingRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// POST /api/public/resume/[token]/view - Track resume view (public access)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    // RATE LIMITING: 20 requests per minute per IP to prevent view count inflation
    const identifier = getClientIdentifier(request);
    const rateLimitResult = await viewTrackingRateLimit.limit(identifier);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Too many requests',
          message: 'Rate limit exceeded. Please try again later.',
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
          },
        }
      );
    }

    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const isPreview = searchParams.get('preview') === 'true';

    // Don't track views for preview mode
    if (isPreview) {
      return NextResponse.json({ success: true, tracked: false, reason: 'preview' });
    }

    // Try to get resume by private token first, then by share link token
    let resume = await ResumeDatabase.getResumeByToken(token);

    if (!resume) {
      // Try to get by share link token
      resume = await ResumeDatabase.getResumeByShareToken(token);
    }

    if (!resume || resume.is_archived) {
      return NextResponse.json(
        { error: 'Resume not found' },
        { status: 404 }
      );
    }

    // Increment view count
    try {
      await ResumeDatabase.incrementViewCount(resume.id);
      return NextResponse.json({ success: true, tracked: true });
    } catch (error) {
      console.error('Failed to increment view count:', error);
      return NextResponse.json(
        { error: 'Failed to track view' },
        { status: 500 }
      );
    }
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error tracking view', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to track view' },
      { status: 500 }
    );
  }
}

