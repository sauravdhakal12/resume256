import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth-helper';
import { ResumeDatabase } from '@/lib/db/client';

// GET /api/account - Get authenticated user information
export async function GET() {
  const user = await getAuthenticatedUser();

  if (!user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ user });
}

// DELETE /api/account - Delete user account and all associated data
export async function DELETE(request: NextRequest) {
  const user = await getAuthenticatedUser();

  if (!user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const ownerId = user.id;
    
    // Delete all user data (resumes and share links)
    const success = await ResumeDatabase.deleteAllUserData(ownerId);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to delete account data' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error deleting account', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to delete account' },
      { status: 500 }
    );
  }
}

