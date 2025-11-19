import { Button } from '@/components/ui';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

interface DashboardHeaderProps {
  hasKey: boolean;
  isAdding: boolean;
  onAddDemo: () => void;
}

/**
 * Premium dashboard header with elegant actions
 */
export default function DashboardHeader({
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
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
            Your Resumes
          </h2>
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

