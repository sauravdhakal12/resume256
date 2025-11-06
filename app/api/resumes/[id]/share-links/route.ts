import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { resumeRateLimit, shareLinkRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// GET /api/resumes/[id]/share-links - Get all share links for a resume (with owner verification)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // RATE LIMITING: 30 requests per minute per user
    const identifier = getClientIdentifier(request, session.user.id);
    const rateLimitResult = await resumeRateLimit.limit(identifier);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Too many requests',
          message: 'Rate limit exceeded. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
            'Retry-After': Math.ceil((rateLimitResult.reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    const { id } = await params;
    const ownerId = session.user.id;

    // Verify ownership before fetching share links
    const resume = await ResumeDatabase.getResumeById(id, ownerId);
    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    const shareLinks = await ResumeDatabase.getShareLinksByResumeId(id);

    return NextResponse.json(shareLinks);
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error fetching share links', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to fetch share links' },
      { status: 500 }
    );
  }
}

// POST /api/resumes/[id]/share-links - Create a new share link (with owner verification)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // RATE LIMITING: 10 share link creations per hour per user
    const identifier = getClientIdentifier(request, session.user.id);
    const rateLimitResult = await shareLinkRateLimit.limit(identifier);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Too many requests',
          message: 'Rate limit exceeded. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
            'Retry-After': Math.ceil((rateLimitResult.reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { label, alias } = body;
    const ownerId = session.user.id;

    // Verify the resume exists, belongs to the user, and is shareable
    const resume = await ResumeDatabase.getResumeById(id, ownerId);
    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    if (!resume.is_shareable) {
      return NextResponse.json(
        { error: 'Resume must be shareable to create share links' },
        { status: 400 }
      );
    }

    const shareLink = await ResumeDatabase.createShareLink(id, label, alias);

    return NextResponse.json(shareLink);
  } catch (error: unknown) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error creating share link', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });

    // Return specific error message if it's an alias validation error
    if (error instanceof Error && error.message && (error.message.includes('alias') || error.message.includes('Alias'))) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create share link' },
      { status: 500 }
    );
  }
}

