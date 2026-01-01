'use client';

import { useState } from 'react';

import { ResumeTheme } from '@/lib/types';
import { getTemplateMetadata } from '@/features/resume/utils/template-metadata';

interface TemplateInfoPanelProps {
  theme: ResumeTheme;
}

export default function TemplateInfoPanel({ theme }: TemplateInfoPanelProps) {
  const metadata = getTemplateMetadata(theme);
  const [isExpanded, setIsExpanded] = useState(false);

  if (!metadata) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6 transition-all duration-200">
      <div
        className="flex items-start justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{metadata.label}</h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{metadata.description}</p>
        </div>
        <button
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          aria-label={isExpanded ? "Collapse details" : "Expand details"}
        >
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 animate-in fade-in slide-in-from-top-2 duration-200">
          {(metadata.industries.length > 0 || metadata.bestFor.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Industries */}
              {metadata.industries.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-primary-hover dark:text-brand-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Industries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {metadata.industries.map((industry, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 bg-brand-primary/5 dark:bg-brand-primary-hover/30 text-brand-primary-hover dark:text-brand-primary/30 rounded-md border border-brand-primary/10 dark:border-brand-primary-hover"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Best For */}
              {metadata.bestFor.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-success-hover dark:text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Best For
                  </h4>
                  <ul className="space-y-1">
                    {metadata.bestFor.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-1.5">
                        <span className="text-success-hover dark:text-success mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Characteristics */}
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <svg className="w-4 h-4 text-brand-accent-hover dark:text-brand-accent-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Design Characteristics
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {metadata.characteristics.map((char, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 bg-brand-accent/5 dark:bg-brand-accent-hover/30 text-brand-accent-hover dark:text-brand-accent-light rounded-md border border-brand-accent/10 dark:border-brand-accent-hover"
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

