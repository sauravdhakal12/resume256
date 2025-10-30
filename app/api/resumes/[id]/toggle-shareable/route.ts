import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';

// POST /api/resumes/[id]/toggle-shareable - Toggle shareable flag and re-encrypt (with owner verification)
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
    const { isShareable, encryptedTitle, encryptedContent } = body;
    const ownerId = session.user.id;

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

    const resume = await ResumeDatabase.updateEncryptedResume(id, ownerId, {
      encryptedTitle,
      encryptedContent,
      isShareable,
    });

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Error toggling shareable:', error);
    return NextResponse.json(
      { error: 'Failed to toggle shareable' },
      { status: 500 }
    );
  }
}

