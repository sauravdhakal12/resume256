import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { CreateResumeRequest } from '@/lib/types';
import {
  MAX_ENCRYPTED_TITLE_SIZE,
  MAX_ENCRYPTED_CONTENT_SIZE,
} from '@/lib/validation/constants';
import { resumeRateLimit, getClientIdentifier } from '@/lib/rate-limit';

// GET /api/resumes - List all resumes for the authenticated user
export async function GET(request: NextRequest) {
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
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get('includeArchived') === 'true';

    // Filter resumes by owner_id (user isolation)
    const ownerId = session.user.id;
    const resumes = await ResumeDatabase.getAllResumes(ownerId, includeArchived);
    return NextResponse.json(resumes);
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error fetching resumes', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
      { status: 500 }
    );
  }
}

// POST /api/resumes - Create a new resume for the authenticated user
export async function POST(request: NextRequest) {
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
    const body: CreateResumeRequest = await request.json();
    const ownerId = session.user.id;

    // SECURITY: Validate encrypted data sizes to prevent DoS and storage exhaustion
    const titleSize = body.encryptedTitle.ciphertext?.length || 0;
    const contentSize = body.encryptedContent.ciphertext?.length || 0;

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

    const resume = await ResumeDatabase.createResume(
      ownerId,
      body.encryptedTitle,
      body.encryptedContent,
      body.parentResumeId,
      body.theme || 'professional',
      body.isShareable || false,
      body.colorScheme
    );
    return NextResponse.json(resume, { status: 201 });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error creating resume', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to create resume' },
      { status: 500 }
    );
  }
}

