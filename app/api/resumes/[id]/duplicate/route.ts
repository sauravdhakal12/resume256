import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';

// POST /api/resumes/[id]/duplicate - Duplicate a resume (with owner verification)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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
    console.error('Error duplicating resume:', error);
    return NextResponse.json(
      { error: 'Failed to duplicate resume' },
      { status: 500 }
    );
  }
}

