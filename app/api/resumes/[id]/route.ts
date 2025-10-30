import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';
import { UpdateResumeRequest } from '@/lib/types';

// GET /api/resumes/[id] - Get a specific resume (with owner verification)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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
    console.error('Error fetching resume:', error);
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

  try {
    const { id } = await params;
    const body: UpdateResumeRequest = await request.json();
    const ownerId = session.user.id;

    // Handle encrypted resume update
    if (body.isEncrypted && (body.encryptedTitle || body.encryptedContent)) {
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
    console.error('Error updating resume:', error);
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

  try {
    const { id } = await params;
    const ownerId = session.user.id;
    const success = await ResumeDatabase.deleteResume(id, ownerId);

    if (!success) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting resume:', error);
    return NextResponse.json(
      { error: 'Failed to delete resume' },
      { status: 500 }
    );
  }
}

