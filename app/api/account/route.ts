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

// DELETE /api/account - Delete application data and mark Stack Auth account for deletion
export async function DELETE(request: NextRequest) {
  const user = await getAuthenticatedUser();

  if (!user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const ownerId = user.id;
    const scheduledDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now
    const scheduledDateISO = scheduledDate.toISOString(); // Convert to ISO string for SQL

    // 1. Delete all application data (resumes and share links)
    const success = await ResumeDatabase.deleteAllUserData(ownerId);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to delete account data' },
        { status: 500 }
      );
    }

    // 2. Create deletion request record (for reference/audit)
    const { sql } = await import('@vercel/postgres');
    await sql`
      INSERT INTO user_deletion_requests (owner_id, requested_at, scheduled_for)
      VALUES (${ownerId}, NOW(), ${scheduledDateISO})
      ON CONFLICT (owner_id) DO UPDATE
      SET requested_at = NOW(), scheduled_for = ${scheduledDateISO}, deleted = FALSE
    `;

    // 3. Update Stack Auth metadata (blocks user immediately)
    const { stackServerApp } = await import('@/src/stack');
    const stackUser = await stackServerApp.getUser({ userId: ownerId });

    if (stackUser) {
      await stackUser.update({
        serverMetadata: {
          accountStatus: 'pending_deletion',
          deletionRequestedAt: new Date().toISOString(),
          scheduledDeletionAt: scheduledDate.toISOString(),
        }
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Account data deleted, Stack Auth account marked for deletion',
      scheduledFor: scheduledDate.toISOString(),
      gracePeriodDays: 30
    });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    console.error('Error processing account deletion', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to process account deletion' },
      { status: 500 }
    );
  }
}

