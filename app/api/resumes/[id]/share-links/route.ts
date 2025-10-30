import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';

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
    console.error('Error fetching share links:', error);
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
  } catch (error: any) {
    console.error('Error creating share link:', error);

    // Return specific error message if it's an alias validation error
    if (error.message && (error.message.includes('alias') || error.message.includes('Alias'))) {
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

