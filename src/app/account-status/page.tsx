import { stackServerApp } from '@/stack';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui';

export default async function AccountStatusPage() {
  const user = await stackServerApp.getUser();

  // If no user, redirect to sign in
  if (!user) {
    redirect('/handler/signin');
  }

  // Get account status from metadata
  const accountStatus = user.serverMetadata?.accountStatus as string | undefined;
  const scheduledDeletionAt = user.serverMetadata?.scheduledDeletionAt as string | undefined;
  const bannedReason = user.serverMetadata?.bannedReason as string | undefined;

  // If account is active, redirect to dashboard
  if (!accountStatus || accountStatus === 'active') {
    redirect('/dashboard');
  }

  // Support email (can be configured via environment variable)
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'resume256@protonmail.com';

  // Calculate days remaining for pending deletion
  let daysRemaining = 0;
  if (scheduledDeletionAt) {
    const scheduledDate = new Date(scheduledDeletionAt);
    const now = new Date();
    const diffTime = scheduledDate.getTime() - now.getTime();
    daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-brand-primary-bg to-brand-accent-bg dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Pending Deletion Status */}
        {accountStatus === 'pending_deletion' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-border">
            {/* Warning Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-warning-bg dark:bg-warning-bg-dark/30 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-warning"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-center text-foreground mb-4 tracking-tight">
              Account Pending Deletion
            </h1>

            {/* Message */}
            <div className="space-y-4 text-foreground mb-8">
              <p className="text-center text-lg">
                Your account is scheduled for permanent deletion.
              </p>

              <div className="bg-warning-bg dark:bg-warning-bg-dark/20 border border-warning rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 text-warning flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div className="flex-1">
                    <p className="font-bold text-warning-hover dark:text-warning/20 mb-2">
                      What happens next:
                    </p>
                    <ul className="space-y-2 text-sm text-warning-hover dark:text-warning/30">
                      <li>• All your resume data has been deleted</li>
                      <li>• Your encryption keys have been removed</li>
                      <li>
                        • Your account will be permanently deleted in{' '}
                        <span className="font-bold">{daysRemaining} days</span>
                        {scheduledDeletionAt && (
                          <span className="text-xs block mt-1">
                            (on {new Date(scheduledDeletionAt).toLocaleDateString()})
                          </span>
                        )}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-info-bg dark:bg-info-bg-dark/20 border border-info rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 text-info flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div className="flex-1">
                    <p className="font-bold text-foreground mb-2">
                      Changed your mind?
                    </p>
                    <p className="text-sm text-foreground">
                      If you would like to cancel the deletion, please contact our support team at{' '}
                      <a
                        href={`mailto:${supportEmail}`}
                        className="font-bold underline hover:text-info"
                      >
                        {supportEmail}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sign Out Button */}
            <div className="flex justify-center">
              <Button
                variant="neutral"
                size="md"
                href="/handler/signout"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                }
              >
                Sign Out
              </Button>
            </div>
          </div>
        )}

        {/* Banned Status */}
        {accountStatus === 'banned' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-border">
            {/* Ban Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-danger-bg dark:bg-danger-bg-dark/30 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-danger"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                  />
                </svg>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-center text-foreground mb-4 tracking-tight">
              Account Suspended
            </h1>

            {/* Message */}
            <div className="space-y-4 text-foreground mb-8">
              <p className="text-center text-lg">
                Your account has been suspended and you cannot access the dashboard.
              </p>

              {bannedReason && (
                <div className="bg-danger-bg dark:bg-danger-bg-dark/20 border border-danger rounded-lg p-4">
                  <p className="font-bold text-foreground mb-2">Reason:</p>
                  <p className="text-sm text-foreground">{bannedReason}</p>
                </div>
              )}

              <div className="bg-info-bg dark:bg-info-bg-dark/20 border border-info rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 text-info flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div className="flex-1">
                    <p className="font-bold text-brand-primary-hover dark:text-brand-primary/20 mb-2">
                      Need help?
                    </p>
                    <p className="text-sm text-brand-primary-hover dark:text-brand-primary/30">
                      If you believe this is a mistake, please contact our support team at{' '}
                      <a
                        href={`mailto:${supportEmail}`}
                        className="font-bold underline hover:text-brand-primary-hover dark:hover:text-brand-primary-light"
                      >
                        {supportEmail}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sign Out Button */}
            <div className="flex justify-center">
              <Button
                variant="neutral"
                size="md"
                href="/handler/signout"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                }
              >
                Sign Out
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

