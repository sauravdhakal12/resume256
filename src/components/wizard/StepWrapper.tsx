'use client';

import { ReactNode } from 'react';

interface StepWrapperProps {
  children: ReactNode;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
  showSkip?: boolean;
  onSkip?: () => void;
}

export default function StepWrapper({
  children,
  onNext,
  onBack,
  isFirst,
  isLast,
  nextLabel = 'Continue',
  backLabel = 'Back',
  nextDisabled = false,
  showSkip = false,
  onSkip,
}: StepWrapperProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Content Area - Scrollable with better visibility */}
      <div className="flex-1 overflow-y-auto px-6 py-8 min-h-0">
        <div className="max-w-3xl mx-auto pb-8">
          {children}
        </div>
      </div>

      {/* Navigation Footer - Fixed */}
      <div className="flex-shrink-0 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            disabled={isFirst}
            className={`
              px-6 py-3 rounded-xl font-semibold transition-all duration-200
              ${isFirst
                ? 'invisible'
                : 'text-gray-700 dark:text-gray-300 border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
              }
            `}
          >
            ← {backLabel}
          </button>

          {/* Skip Button (if applicable) */}
          {showSkip && onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 underline"
            >
              Skip this step
            </button>
          )}

          {/* Next/Finish Button */}
          <button
            type="button"
            onClick={onNext}
            disabled={nextDisabled}
            className={`
              px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-md
              ${nextDisabled
                ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand-primary to-brand-accent text-white hover:shadow-lg hover:scale-105'
              }
            `}
          >
            {isLast ? '✓ Finish' : `${nextLabel} →`}
          </button>
        </div>
      </div>
    </div>
  );
}

