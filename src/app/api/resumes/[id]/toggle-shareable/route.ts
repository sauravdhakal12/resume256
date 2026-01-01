import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth-helper';
import { ResumeDatabase } from '@/lib/db/client';
import {
  MAX_ENCRYPTED_TITLE_SIZE,
  MAX_ENCRYPTED_CONTENT_SIZE,
} from '@/features/resume/validation/constants';
import { resumeRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// POST /api/resumes/[id]/toggle-shareable - Toggle shareable flag and re-encrypt (with owner verification)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getAuthenticatedUser();

  if (!user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // RATE LIMITING: 30 requests per minute per user
  const identifier = getClientIdentifier(request, user.id);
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
    const { isShareable, encryptedTitle, encryptedContent, createShareLink, shareLinkLabel } = body;
    const ownerId = user.id;

    if (isShareable === undefined) {
      return NextResponse.json(
        { error: 'isShareable is required' },
        { status: 400 }
      );
    }

    // If toggling to shareable, we need the re-encrypted data with a new key
    // If toggling to non-shareable, we need the re-encrypted data with the master key
    if (!encryptedTitle || !encryptedContent) {
      return NextResponse.json(
        { error: 'encryptedTitle and encryptedContent are required' },
        { status: 400 }
      );
    }

    // SECURITY: Validate encrypted data sizes to prevent DoS and storage exhaustion
    const titleSize = encryptedTitle.ciphertext?.length || 0;
    const contentSize = encryptedContent.ciphertext?.length || 0;

    if (titleSize > MAX_ENCRYPTED_TITLE_SIZE) {
      return NextResponse.json(
        {
          error: 'Encrypted title too large',
          details: `Maximum size is ${MAX_ENCRYPTED_TITLE_SIZE} bytes (${Math.round(MAX_ENCRYPTED_TITLE_SIZE / 1024)}KB)`
        },
        { status: 413 } // 413 Payload Too Large
      );
    }

    if (contentSize > MAX_ENCRYPTED_CONTENT_SIZE) {
      return NextResponse.json(
        {
          error: 'Encrypted content too large',
          details: `Maximum size is ${MAX_ENCRYPTED_CONTENT_SIZE} bytes (${Math.round(MAX_ENCRYPTED_CONTENT_SIZE / 1024)}KB)`
        },
        { status: 413 } // 413 Payload Too Large
      );
    }

    const resume = await ResumeDatabase.updateResume(id, ownerId, {
      encryptedTitle,
      encryptedContent,
      isShareable,
    });

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Optionally create a share link when enabling sharing
    let shareLink = null;
    if (isShareable && createShareLink) {
      try {
        shareLink = await ResumeDatabase.createShareLink(id, shareLinkLabel || 'Default');
      } catch (shareLinkError) {
        // SECURITY: Log only non-sensitive metadata
        console.error('Error creating share link during toggle', {
          errorType: shareLinkError instanceof Error ? shareLinkError.constructor.name : 'Unknown',
          timestamp: new Date().toISOString(),
        });
        // Don't fail the whole operation if share link creation fails
        // The resume is already shareable, user can create links manually
      }
    }

    return NextResponse.json({ resume, shareLink });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error toggling shareable', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to toggle shareable' },
      { status: 500 }
    );
  }
}

