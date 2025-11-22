import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth-helper';
import { ResumeDatabase } from '@/lib/db/client';
import { resumeRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';

// DELETE /api/resumes/bulk-delete - Delete all resumes for the authenticated user
export async function DELETE(request: NextRequest) {
  const user = await getAuthenticatedUser();

  if (!user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Rate limiting
  const clientId = getClientIdentifier(request);
  const rateLimitResult = await resumeRateLimit.limit(clientId);

  if (!rateLimitResult.success) {
    return NextResponse.json(
      {
        error: formatRateLimitError(rateLimitResult.reset),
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
    const ownerId = user.id;
    
    // Delete all resumes and associated share links for this user
    const success = await ResumeDatabase.deleteAllUserData(ownerId);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to delete resumes' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error deleting all resumes', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to delete resumes' },
      { status: 500 }
    );
  }
}

