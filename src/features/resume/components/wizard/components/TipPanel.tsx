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
          bg: 'bg-brand-primary/5 dark:bg-brand-primary-hover/30',
          border: 'border-brand-primary/20 dark:border-brand-primary-hover',
          text: 'text-brand-primary-hover dark:text-brand-primary/10',
          icon: 'bg-brand-primary/20 dark:bg-brand-primary-hover',
          title: 'text-brand-primary-hover dark:text-brand-primary/10',
          accent: 'text-brand-primary-hover dark:text-brand-primary-light',
        };
      case 'warning':
        return {
          bg: 'bg-warning/5 dark:bg-warning-hover/30',
          border: 'border-warning/20 dark:border-warning-hover',
          text: 'text-warning-hover dark:text-warning/10',
          icon: 'bg-warning/20 dark:bg-warning-hover',
          title: 'text-warning-hover dark:text-warning/10',
          accent: 'text-warning-hover dark:text-warning',
        };
      case 'success':
        return {
          bg: 'bg-success/5 dark:bg-success-hover/30',
          border: 'border-success/20 dark:border-success-hover',
          text: 'text-success-hover dark:text-success/10',
          icon: 'bg-success/20 dark:bg-success-hover',
          title: 'text-success-hover dark:text-success/10',
          accent: 'text-success-hover dark:text-success',
        };
      case 'tip':
      default:
        return {
          bg: 'bg-brand-accent/5 dark:bg-brand-accent-hover/30',
          border: 'border-brand-accent/20 dark:border-brand-accent-hover',
          text: 'text-brand-accent-hover dark:text-brand-accent/10',
          icon: 'bg-brand-accent/20 dark:bg-brand-accent-hover',
          title: 'text-brand-accent-hover dark:text-brand-accent/10',
          accent: 'text-brand-accent-hover dark:text-brand-accent-light',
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
          className="fixed inset-0 bg-black/30 backdrop-blur-md z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full sm:w-[480px] z-50
          bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl
          shadow-2xl border-l border-gray-200/50 dark:border-gray-800/50
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          overflow-hidden flex flex-col
        `}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-800/50 bg-gradient-to-r from-brand-accent/5 to-brand-primary/5 dark:from-gray-800/50 dark:to-gray-800/30">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-brand-accent-hover to-brand-primary-hover bg-clip-text text-transparent">Best Practices</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tips.length} helpful guidelines</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors"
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
                  transition-all duration-300 hover:shadow-lg hover:scale-105
                  backdrop-blur-sm cursor-default
                  group
                `}
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${colors.icon} flex items-center justify-center ${colors.accent} group-hover:scale-110 transition-transform duration-300`}>
                      {getTipIcon(tip.type)}
                    </div>
                    <h3 className={`text-base font-bold ${colors.title} pt-0.5 group-hover:translate-x-1 transition-transform duration-300`}>
                      {tip.title}
                    </h3>
                  </div>
                  {Array.isArray(tip.content) ? (
                    <ul className={`space-y-2 text-sm ${colors.text} ml-13 list-disc list-inside`}>
                      {tip.content.map((item, i) => (
                        <li key={i} className="leading-relaxed group-hover:translate-x-0.5 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`text-sm ${colors.text} whitespace-pre-line leading-relaxed ml-13 group-hover:translate-x-0.5 transition-transform duration-300`}>
                      {tip.content}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Panel Footer */}
        <div className="p-6 border-t border-gray-200/50 dark:border-gray-800/50 bg-gradient-to-r from-gray-50 to-gray-50/50 dark:from-gray-800/30 dark:to-gray-800/10">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full px-4 py-3 bg-gradient-to-r from-brand-accent-hover to-brand-primary-hover text-white rounded-lg text-sm font-bold hover:shadow-xl hover:shadow-brand-accent/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
          >
            <span>Got it!</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

