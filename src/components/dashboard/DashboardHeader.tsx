import { Button } from '@/components/ui';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

interface DashboardHeaderProps {
  resumeCount: number;
  totalViews: number;
  hasKey: boolean;
  isAdding: boolean;
  onAddDemo: () => void;
}

/**
 * Premium dashboard header with elegant stats and actions
 */
export default function DashboardHeader({
  resumeCount,
  totalViews,
  hasKey,
  isAdding,
  onAddDemo,
}: DashboardHeaderProps) {
  return (
    <div className="relative">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl blur-3xl -z-10 pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl px-8 py-6 border border-white/20 dark:border-gray-700/50 shadow-xl">
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              Your Resumes
            </h2>
            {/* Premium Stats Pills */}
            {hasKey && (
              <div className="flex gap-2 animate-fade-in">
                <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full px-4 py-2 border border-blue-200/50 dark:border-blue-700/50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">{resumeCount}</span>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full px-4 py-2 border border-purple-200/50 dark:border-purple-700/50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">{totalViews}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Premium Action Buttons */}
        <div className="flex flex-wrap gap-3">
          {isFeatureEnabled(Feature.PDF_IMPORT) && (
            <Button
              variant="secondary"
              size="sm"
              href={hasKey ? "/dashboard/resumes/import" : undefined}
              disabled={!hasKey}
              title={!hasKey ? "Set up encryption key first" : undefined}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              }
            >
              Import PDF
            </Button>
          )}

          {isFeatureEnabled(Feature.AI) && (
            <Button
              variant="secondary"
              size="sm"
              href={hasKey ? "/dashboard/resumes/new-ai" : undefined}
              disabled={!hasKey}
              title={!hasKey ? "Set up encryption key first" : undefined}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            >
              AI Assistant
            </Button>
          )}

          <Button
            variant="primary"
            size="sm"
            onClick={onAddDemo}
            disabled={isAdding || !hasKey}
            loading={isAdding}
            title={!hasKey ? "Set up encryption key first" : ""}
            icon={
              !isAdding && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              )
            }
          >
            {isAdding ? 'Adding...' : 'Add Demo'}
          </Button>
        </div>
      </div>
    </div>
  );
}

