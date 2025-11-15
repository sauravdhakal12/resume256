'use client';

import { WizardStep } from './types';

interface VerticalProgressTrackerProps {
  steps: WizardStep[];
  currentStepIndex: number;
  completedSteps: Set<number>;
  onStepClick?: (index: number) => void;
}

export default function VerticalProgressTracker({
  steps,
  currentStepIndex,
  completedSteps,
  onStepClick,
}: VerticalProgressTrackerProps) {
  const progress = ((completedSteps.size) / steps.length) * 100;

  return (
    <div className="w-full h-full flex flex-col">
      {/* Progress Header */}
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            Progress
          </span>
          <span className="text-xs font-semibold text-brand-primary">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Vertical Step List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-1">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStepIndex;
            const isAccessible = index <= currentStepIndex || isCompleted;

            return (
              <div key={step.id} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-4 top-10 bottom-0 w-0.5 -mb-1">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isCompleted
                          ? 'bg-success'
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    />
                  </div>
                )}

                {/* Step Button */}
                <button
                  onClick={() => isAccessible && onStepClick?.(index)}
                  disabled={!isAccessible}
                  className={`
                    relative w-full flex items-start gap-3 p-3 rounded-lg transition-all duration-300 text-left
                    ${isCurrent
                      ? 'bg-brand-primary/10 dark:bg-brand-primary/20 border-2 border-brand-primary'
                      : isCompleted
                      ? 'hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-transparent'
                      : 'border-2 border-transparent'
                    }
                    ${isAccessible && !isCurrent ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800' : ''}
                    ${!isAccessible ? 'cursor-not-allowed opacity-50' : ''}
                  `}
                  title={step.title}
                >
                  {/* Step Circle */}
                  <div
                    className={`
                      relative flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300
                      ${isCurrent
                        ? 'border-brand-primary bg-brand-primary text-white shadow-md'
                        : isCompleted
                        ? 'border-success bg-success text-white'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-xs font-bold">{index + 1}</span>
                    )}
                  </div>

                  {/* Step Info */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className={`text-sm font-semibold ${
                      isCurrent
                        ? 'text-brand-primary'
                        : isCompleted
                        ? 'text-gray-900 dark:text-gray-100'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {step.title}
                      {step.optional && (
                        <span className="ml-1.5 text-xs font-normal text-gray-400 dark:text-gray-500">
                          (optional)
                        </span>
                      )}
                    </div>
                    {isCurrent && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 line-clamp-2">
                        {step.description}
                      </p>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

