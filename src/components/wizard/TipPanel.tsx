'use client';

import { useState, useEffect } from 'react';
import { wizardTips, Tip } from './wizardTips';

interface TipPanelProps {
  stepId: string;
}

export default function TipPanel({ stepId }: TipPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const tips = wizardTips[stepId] || [];

  // Close panel when step changes - intentional reset side effect
  useEffect(() => {
    setIsOpen(false);
  }, [stepId]);

  if (tips.length === 0) return null;

  const getTipColor = (type: Tip['type']) => {
    switch (type) {
      case 'info':
        return {
          bg: 'bg-slate-50 dark:bg-slate-900/20',
          border: 'border-slate-200 dark:border-slate-700',
          text: 'text-slate-700 dark:text-slate-300',
          icon: 'text-slate-600 dark:text-slate-400',
        };
      case 'warning':
        return {
          bg: 'bg-slate-50 dark:bg-slate-900/20',
          border: 'border-slate-200 dark:border-slate-700',
          text: 'text-slate-700 dark:text-slate-300',
          icon: 'text-slate-600 dark:text-slate-400',
        };
      case 'success':
        return {
          bg: 'bg-slate-50 dark:bg-slate-900/20',
          border: 'border-slate-200 dark:border-slate-700',
          text: 'text-slate-700 dark:text-slate-300',
          icon: 'text-slate-600 dark:text-slate-400',
        };
      case 'tip':
      default:
        return {
          bg: 'bg-slate-50 dark:bg-slate-900/20',
          border: 'border-slate-200 dark:border-slate-700',
          text: 'text-slate-700 dark:text-slate-300',
          icon: 'text-slate-600 dark:text-slate-400',
        };
    }
  };

  return (
    <>
      {/* Floating Tip Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="
          fixed bottom-6 right-6 z-40
          flex items-center gap-2.5 px-4 py-2.5
          bg-white dark:bg-gray-800
          text-gray-700 dark:text-gray-300
          border border-gray-200 dark:border-gray-700
          rounded-lg shadow-sm
          hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600
          transition-all duration-200
        "
        aria-label="View tips"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm font-medium">Tips</span>
        {/* Badge */}
        <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs font-medium">
          {tips.length}
        </span>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-200"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full sm:w-[420px] z-50
          bg-white dark:bg-gray-900
          shadow-xl border-l border-gray-200 dark:border-gray-800
          transform transition-transform duration-200 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          overflow-hidden flex flex-col
        `}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Best Practices</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{tips.length} guidelines</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close tips"
          >
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {tips.map((tip, index) => {
            const colors = getTipColor(tip.type);
            return (
              <div
                key={index}
                className={`
                  p-4 rounded-lg border ${colors.bg} ${colors.border}
                  transition-colors duration-150
                `}
              >
                <div className="space-y-2">
                  <h3 className={`text-sm font-semibold ${colors.text}`}>
                    {tip.title}
                  </h3>
                  {Array.isArray(tip.content) ? (
                    <ul className={`space-y-1.5 text-sm ${colors.text}`}>
                      {tip.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${colors.icon}`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`text-sm ${colors.text} whitespace-pre-line leading-relaxed`}>
                      {tip.content}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Panel Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full px-4 py-2.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}

