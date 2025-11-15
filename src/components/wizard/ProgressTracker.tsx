'use client';

import { WizardStep } from './types';

interface ProgressTrackerProps {
  steps: WizardStep[];
  currentStepIndex: number;
  completedSteps: Set<number>;
  onStepClick?: (index: number) => void;
}

export default function ProgressTracker({
  steps,
  currentStepIndex,
  completedSteps,
  onStepClick,
}: ProgressTrackerProps) {
  const progress = ((completedSteps.size) / steps.length) * 100;

  return (
    <div className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      {/* Compact Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
          <span className="text-xs font-semibold text-brand-primary">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Compact Step Indicators */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.has(index);
          const isCurrent = index === currentStepIndex;
          const isAccessible = index <= currentStepIndex || isCompleted;

          return (
            <div key={step.id} className="flex items-center flex-1">
              {/* Compact Step Circle */}
              <button
                onClick={() => isAccessible && onStepClick?.(index)}
                disabled={!isAccessible}
                className={`
                  relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300
                  ${isCurrent
                    ? 'border-brand-primary bg-brand-primary text-white scale-110 shadow-md'
                    : isCompleted
                    ? 'border-success bg-success text-white hover:scale-105'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500'
                  }
                  ${isAccessible && !isCurrent ? 'cursor-pointer hover:border-brand-primary' : ''}
                  ${!isAccessible ? 'cursor-not-allowed opacity-50' : ''}
                `}
                title={step.title}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </button>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-1.5">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isCompleted
                        ? 'bg-success'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact Current Step Info */}
      <div className="mt-3 text-center">
        <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">
          {steps[currentStepIndex].title}
        </h2>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
          {steps[currentStepIndex].description}
        </p>
      </div>
    </div>
  );
}

