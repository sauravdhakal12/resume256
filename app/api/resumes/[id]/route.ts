import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { UpdateResumeRequest } from '@/lib/types';
import {
  MAX_ENCRYPTED_TITLE_SIZE,
  MAX_ENCRYPTED_CONTENT_SIZE,
  MAX_UNENCRYPTED_TITLE_SIZE,
  MAX_UNENCRYPTED_CONTENT_SIZE,
} from '@/lib/validation/constants';
import { resumeRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// GET /api/resumes/[id] - Get a specific resume (with owner verification)
export async function GET(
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
    const { searchParams } = new URL(request.url);
    const encrypted = searchParams.get('encrypted') === 'true';
    const ownerId = session.user.id;

    if (encrypted) {
      const resume = await ResumeDatabase.getEncryptedResumeById(id, ownerId);
      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }
      return NextResponse.json(resume);
    } else {
      const resume = await ResumeDatabase.getResumeById(id, ownerId);
      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }
      return NextResponse.json(resume);
    }
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error fetching resume', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to fetch resume' },
      { status: 500 }
    );
  }
}

// PATCH /api/resumes/[id] - Update a resume (with owner verification)
export async function PATCH(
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
    const body: UpdateResumeRequest = await request.json();
    const ownerId = session.user.id;

    // Handle encrypted resume update
    if (body.isEncrypted && (body.encryptedTitle || body.encryptedContent)) {
      // SECURITY: Validate encrypted data sizes to prevent DoS and storage exhaustion
      if (body.encryptedTitle) {
        const titleSize = body.encryptedTitle.ciphertext?.length || 0;
        if (titleSize > MAX_ENCRYPTED_TITLE_SIZE) {
          return NextResponse.json(
            {
              error: 'Encrypted title too large',
              details: `Maximum size is ${MAX_ENCRYPTED_TITLE_SIZE} bytes (${Math.round(MAX_ENCRYPTED_TITLE_SIZE / 1024)}KB)`
            },
            { status: 413 } // 413 Payload Too Large
          );
        }
      }

      if (body.encryptedContent) {
        const contentSize = body.encryptedContent.ciphertext?.length || 0;
        if (contentSize > MAX_ENCRYPTED_CONTENT_SIZE) {
          return NextResponse.json(
            {
              error: 'Encrypted content too large',
              details: `Maximum size is ${MAX_ENCRYPTED_CONTENT_SIZE} bytes (${Math.round(MAX_ENCRYPTED_CONTENT_SIZE / 1024)}KB)`
            },
            { status: 413 } // 413 Payload Too Large
          );
        }
      }

      const resume = await ResumeDatabase.updateEncryptedResume(id, ownerId, {
        encryptedTitle: body.encryptedTitle,
        encryptedContent: body.encryptedContent,
        isArchived: body.isArchived,
        isPublic: body.isPublic,
        theme: body.theme,
      });

      if (!resume) {
        return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
      }

      return NextResponse.json(resume);
    }

    // Handle unencrypted resume update (legacy)
    // SECURITY: Validate unencrypted data sizes
    if (body.title && body.title.length > MAX_UNENCRYPTED_TITLE_SIZE) {
      return NextResponse.json(
        {
          error: 'Title too long',
          details: `Maximum length is ${MAX_UNENCRYPTED_TITLE_SIZE} characters`
        },
        { status: 413 }
      );
    }

    if (body.content) {
      const contentSize = JSON.stringify(body.content).length;
      if (contentSize > MAX_UNENCRYPTED_CONTENT_SIZE) {
        return NextResponse.json(
          {
            error: 'Content too large',
            details: `Maximum size is ${Math.round(MAX_UNENCRYPTED_CONTENT_SIZE / 1024)}KB`
          },
          { status: 413 }
        );
      }
    }

    const resume = await ResumeDatabase.updateResume(id, ownerId, {
      title: body.title,
      content: body.content,
      isArchived: body.isArchived,
      isPublic: body.isPublic,
      theme: body.theme,
    });

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    return NextResponse.json(resume);
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error updating resume', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to update resume' },
      { status: 500 }
    );
  }
}

// DELETE /api/resumes/[id] - Delete a resume (with owner verification)
export async function DELETE(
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
    const ownerId = session.user.id;
    const success = await ResumeDatabase.deleteResume(id, ownerId);

    if (!success) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error deleting resume', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to delete resume' },
      { status: 500 }
    );
  }
}

