import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ResumeDatabase } from '@/lib/db/client';

// PATCH /api/share-links/[id] - Update a share link's alias
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { alias } = body;

    if (!alias) {
      return NextResponse.json(
        { error: 'Alias is required' },
        { status: 400 }
      );
    }

    const updatedLink = await ResumeDatabase.updateShareLink(id, alias);

    return NextResponse.json(updatedLink);
  } catch (error: any) {
    console.error('Error updating share link:', error);

    // Return specific error message if it's an alias validation error
    if (error.message && (error.message.includes('alias') || error.message.includes('Alias'))) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update share link' },
      { status: 500 }
    );
  }
}

// DELETE /api/share-links/[id] - Delete a share link
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const success = await ResumeDatabase.deleteShareLink(id);

    if (!success) {
      return NextResponse.json(
        { error: 'Share link not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting share link:', error);
    return NextResponse.json(
      { error: 'Failed to delete share link' },
      { status: 500 }
    );
  }
}

