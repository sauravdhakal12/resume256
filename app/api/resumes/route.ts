import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { CreateResumeRequest } from '@/lib/types';

// GET /api/resumes - List all resumes for the authenticated user
export async function GET(request: NextRequest) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get('includeArchived') === 'true';
    const encrypted = searchParams.get('encrypted') === 'true';

    // Filter resumes by owner_id (user isolation)
    const ownerId = session.user.id;

    if (encrypted) {
      const resumes = await ResumeDatabase.getAllEncryptedResumes(ownerId, includeArchived);
      return NextResponse.json(resumes);
    } else {
      const resumes = await ResumeDatabase.getAllResumes(ownerId, includeArchived);
      return NextResponse.json(resumes);
    }
  } catch (error) {
    console.error('Error fetching resumes:', error);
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

  try {
    const body: CreateResumeRequest = await request.json();
    const ownerId = session.user.id;

    // Handle encrypted resume creation
    if (body.isEncrypted && body.encryptedTitle && body.encryptedContent) {
      const resume = await ResumeDatabase.createEncryptedResume(
        ownerId,
        body.encryptedTitle,
        body.encryptedContent,
        body.parentResumeId,
        body.theme || 'professional',
        body.isShareable || false
      );
      return NextResponse.json(resume, { status: 201 });
    }

    // Handle unencrypted resume creation (legacy)
    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const resume = await ResumeDatabase.createResume(
      ownerId,
      body.title,
      body.content,
      body.parentResumeId
    );

    return NextResponse.json(resume, { status: 201 });
  } catch (error) {
    console.error('Error creating resume:', error);
    return NextResponse.json(
      { error: 'Failed to create resume' },
      { status: 500 }
    );
  }
}

