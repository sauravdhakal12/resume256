import { Button } from '@/components/ui';

interface EmptyResumeStateProps {
  variant?: 'all' | 'archived';
}

/**
 * Premium empty state with elegant design
 * Shows different content based on variant:
 * - 'all': No resumes at all (default)
 * - 'archived': No archived resumes
 */
export default function EmptyResumeState({ variant = 'all' }: EmptyResumeStateProps) {
  // Archived empty state - same premium design, different content
  if (variant === 'archived') {
    return (
      <div className="relative text-center py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200/60 dark:border-gray-600/60 shadow-2xl overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse pointer-events-none"></div>

        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative flex flex-col items-center space-y-6">
          {/* Premium archive icon with animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-gray-500 via-gray-600 to-gray-700 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-500 hover:rotate-6">
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
          </div>

          <div className="space-y-3 max-w-md">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              No Archived Resumes
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-relaxed">
              Archive resumes you&apos;re not actively using to keep your workspace organized.<br />
              You can restore them anytime.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Default 'all' variant - premium design for when user has no resumes
  return (
    <div className="relative text-center py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200/60 dark:border-gray-600/60 shadow-2xl overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse pointer-events-none"></div>

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative flex flex-col items-center space-y-6">
        {/* Premium icon with animation */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
          <div className="relative w-28 h-28 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-500 hover:rotate-6">
            <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        <div className="space-y-3 max-w-md">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
            Your Canvas Awaits
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-relaxed">
            Begin your journey to the perfect resume.<br />
            Every masterpiece starts with a single step.
          </p>
        </div>

        <Button
          variant="accent"
          size="lg"
          href="/dashboard/resumes/new"
          className="mt-4"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          }
        >
          Create Your First Resume
        </Button>
      </div>
    </div>
  );
}

