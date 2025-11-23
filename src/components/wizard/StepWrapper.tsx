'use client';

import { ReactNode, useRef, useState, useEffect } from 'react';
import TipPanel from './TipPanel';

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
  stepId?: string;
  tipsOpen?: boolean;
  setTipsOpen?: (open: boolean) => void;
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
  stepId,
  tipsOpen,
  setTipsOpen,
}: StepWrapperProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showBottomShadow, setShowBottomShadow] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(false);

  // Check scroll position and update shadow visibility
  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const isScrollable = scrollHeight > clientHeight;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 10; // 10px threshold

    // Only update state if value actually changed to prevent unnecessary re-renders
    const newShadowValue = isScrollable && !isAtBottom;
    setShowBottomShadow((prev) => prev !== newShadowValue ? newShadowValue : prev);

    // Hide scroll hint once user starts scrolling
    if (scrollTop > 20) {
      setShowScrollHint((prev) => prev ? false : prev);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Check on mount and when content changes
    // Note: Multiple setState calls in checkScroll() are automatically batched by React 18+
    // This synchronous execution is necessary to measure DOM dimensions immediately after mount
    checkScroll();

    // Show scroll hint after a brief delay if content is scrollable
    const hintTimer = setTimeout(() => {
      const { scrollHeight, clientHeight } = container;
      if (scrollHeight > clientHeight) {
        setShowScrollHint(true);
      }
    }, 800);

    // Auto-hide scroll hint after 4 seconds
    const hideTimer = setTimeout(() => {
      setShowScrollHint(false);
    }, 4800);

    // Add scroll listener
    container.addEventListener('scroll', checkScroll);

    // Check on resize - ResizeObserver automatically detects when children change content height
    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(container);

    return () => {
      clearTimeout(hintTimer);
      clearTimeout(hideTimer);
      container.removeEventListener('scroll', checkScroll);
      resizeObserver.disconnect();
    };
  }, []); // Empty deps - ResizeObserver handles content changes automatically

  return (
    <div className="flex flex-col h-full w-full">
      {/* Tip Panel */}
      {stepId && <TipPanel stepId={stepId} isOpen={tipsOpen} setIsOpen={setTipsOpen} />}

      {/* Content Area - Scrollable with scroll indicator */}
      <div className="relative flex-1 min-h-0">
        <div
          ref={scrollContainerRef}
          className="h-full overflow-y-auto py-8 px-6 flex justify-center"
        >
          <div className="w-full max-w-3xl pb-8">
            {children}
          </div>
        </div>

        {/* Bottom Scroll Shadow Indicator */}
        <div
          className={`
            absolute bottom-0 left-0 right-0 h-24 pointer-events-none
            bg-gradient-to-t from-white/95 via-white/60 to-transparent
            dark:from-gray-800/95 dark:via-gray-800/60 dark:to-transparent
            transition-opacity duration-300
            ${showBottomShadow ? 'opacity-100' : 'opacity-0'}
          `}
          aria-hidden="true"
        />

        {/* Scroll Hint - Animated indicator */}
        <div
          className={`
            absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-none
            transition-all duration-500
            ${showScrollHint ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
          `}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg border border-gray-200 dark:border-gray-700">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              Scroll for more
            </span>
            <svg
              className="w-4 h-4 text-brand-primary animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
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
          {showSkip && onSkip && !isLast && (
            <button
              type="button"
              onClick={onSkip}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 underline"
            >
              Skip this step
            </button>
          )}

          {/* Next Button - Hidden on last step, use Create button in header instead */}
          {!isLast && (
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
              {nextLabel} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

