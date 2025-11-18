'use client';

import { WizardStep } from './types';
import { useEffect, useRef, useState } from 'react';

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
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [isAnimating, setIsAnimating] = useState(false);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update indicator position when current step changes
  useEffect(() => {
    const currentStepElement = stepRefs.current[currentStepIndex];
    if (currentStepElement) {
      const parent = currentStepElement.parentElement?.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const stepRect = currentStepElement.getBoundingClientRect();
        
        // Start animation
        setIsAnimating(true);
        
        setIndicatorStyle({
          top: stepRect.top - parentRect.top,
          height: stepRect.height,
        });

        // Clear any existing timeout
        if (animationTimeoutRef.current) {
          clearTimeout(animationTimeoutRef.current);
        }

        // End animation after transition duration (500ms)
        animationTimeoutRef.current = setTimeout(() => {
          setIsAnimating(false);
        }, 500);
      }
    }

    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [currentStepIndex]);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Progress Header */}
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Vertical Step List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="relative space-y-1">
          {/* Animated Selection Indicator */}
          <div
            className="absolute left-0 right-0 bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 dark:from-brand-primary/20 dark:to-brand-accent/20 rounded-lg border-2 border-brand-primary pointer-events-none transition-all duration-500 ease-out"
            style={{
              transform: `translateY(${indicatorStyle.top}px)`,
              height: `${indicatorStyle.height}px`,
              opacity: indicatorStyle.height > 0 ? 1 : 0,
            }}
          />
          {steps.map((step, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStepIndex;

            return (
              <div key={step.id} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-4 top-10 w-0.5 h-[calc(100%-2.5rem)]">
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
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  onClick={() => onStepClick?.(index)}
                  className={`
                    relative w-full flex items-start gap-3 p-3 rounded-lg text-left group
                    ${isCompleted
                      ? 'hover:bg-success/10 dark:hover:bg-success/20 hover:border-success/50 border-2 border-transparent cursor-pointer hover:scale-[1.02] hover:shadow-md transition-all duration-300'
                      : 'border-2 border-transparent cursor-pointer hover:bg-brand-primary/5 dark:hover:bg-brand-primary/10 hover:border-brand-primary/30 hover:scale-[1.02] hover:shadow-md transition-all duration-300'
                    }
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
                        ? 'border-success bg-success text-white group-hover:scale-110 group-hover:shadow-lg'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500 group-hover:border-brand-primary group-hover:text-brand-primary group-hover:scale-110'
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
                    <div className={`text-sm font-semibold transition-colors duration-300 ${
                      isCurrent
                        ? 'text-brand-primary'
                        : isCompleted
                        ? 'text-gray-900 dark:text-gray-100 group-hover:text-success'
                        : 'text-gray-500 dark:text-gray-400 group-hover:text-brand-primary'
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

