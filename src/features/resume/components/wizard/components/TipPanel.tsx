'use client';

import { useState, useEffect } from 'react';
import { wizardTips, Tip } from '../data/wizardTips';

interface TipPanelProps {
  stepId: string;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export default function TipPanel({ stepId, isOpen: controlledIsOpen, setIsOpen: controlledSetIsOpen }: TipPanelProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const tips = wizardTips[stepId] || [];

  // Use controlled state if provided, otherwise use internal state
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const setIsOpen = controlledSetIsOpen || setInternalIsOpen;

  // Close panel when step changes - intentional reset side effect
  useEffect(() => {
    setIsOpen(false);
  }, [stepId, setIsOpen]);

  if (tips.length === 0) return null;

  const getTipColor = (type: Tip['type']) => {
    switch (type) {
      case 'info':
        return {
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          border: 'border-blue-200 dark:border-blue-700',
          text: 'text-gray-700 dark:text-gray-300',
          icon: 'bg-blue-500 dark:bg-blue-600',
          title: 'text-blue-900 dark:text-blue-200',
          accent: 'text-white',
        };
      case 'warning':
        return {
          bg: 'bg-orange-50 dark:bg-orange-900/20',
          border: 'border-orange-200 dark:border-orange-700',
          text: 'text-gray-700 dark:text-gray-300',
          icon: 'bg-orange-500 dark:bg-orange-600',
          title: 'text-orange-900 dark:text-orange-200',
          accent: 'text-white',
        };
      case 'success':
        return {
          bg: 'bg-green-50 dark:bg-green-900/20',
          border: 'border-green-200 dark:border-green-700',
          text: 'text-gray-700 dark:text-gray-300',
          icon: 'bg-green-500 dark:bg-green-600',
          title: 'text-green-900 dark:text-green-200',
          accent: 'text-white',
        };
      case 'tip':
      default:
        return {
          bg: 'bg-purple-50 dark:bg-purple-900/20',
          border: 'border-purple-200 dark:border-purple-700',
          text: 'text-gray-700 dark:text-gray-300',
          icon: 'bg-purple-500 dark:bg-purple-600',
          title: 'text-purple-900 dark:text-purple-200',
          accent: 'text-white',
        };
    }
  };

  const getTipIcon = (type: Tip['type']) => {
    switch (type) {
      case 'info':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
      case 'warning':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'success':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'tip':
      default:
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full sm:w-[480px] z-50
          bg-white dark:bg-gray-900
          shadow-2xl border-l border-gray-200/50 dark:border-gray-800/50
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          overflow-hidden flex flex-col
        `}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Best Practices</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tips.length} helpful guidelines</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close tips"
          >
            <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {tips.map((tip, index) => {
            const colors = getTipColor(tip.type);
            return (
              <div
                key={index}
                className={`
                  p-5 rounded-xl border-2 ${colors.bg} ${colors.border}
                  transition-colors duration-200 cursor-default
                `}
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${colors.icon} flex items-center justify-center ${colors.accent}`}>
                      {getTipIcon(tip.type)}
                    </div>
                    <h3 className={`text-base font-bold ${colors.title} pt-0.5`}>
                      {tip.title}
                    </h3>
                  </div>
                  {Array.isArray(tip.content) ? (
                    <ul className={`space-y-2 text-sm ${colors.text} ml-13 list-disc list-inside`}>
                      {tip.content.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`text-sm ${colors.text} whitespace-pre-line leading-relaxed ml-13`}>
                      {tip.content}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Panel Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full px-4 py-3 bg-brand-accent hover:bg-brand-accent-hover text-white rounded-lg text-sm font-bold transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <span>Got it!</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

