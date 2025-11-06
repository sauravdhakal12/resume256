import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { resumeRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// POST /api/resumes/[id]/duplicate - Duplicate a resume (with owner verification)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

  try {
    const { id } = await params;
    const body = await request.json();
    const encrypted = body.encrypted === true;
    const ownerId = session.user.id;

    if (encrypted) {
      const resume = await ResumeDatabase.duplicateEncryptedResume(id, ownerId);

      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }

      return NextResponse.json(resume, { status: 201 });
    } else {
      const newTitle = body.title;
      const resume = await ResumeDatabase.duplicateResume(id, ownerId, newTitle);

      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }

      return NextResponse.json(resume, { status: 201 });
    }
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error duplicating resume', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to duplicate resume' },
      { status: 500 }
    );
  }
}

