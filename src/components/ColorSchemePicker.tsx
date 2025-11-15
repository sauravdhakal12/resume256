'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ResumeTheme } from '@/lib/types';
import { getAvailableColorSchemes, supportsColorCustomization } from '@/lib/resume-colors';

interface ColorSchemePickerProps {
  templateTheme: ResumeTheme;
  selectedScheme: string | null;
  onSchemeChange: (schemeId: string) => void;
}

/**
 * Premium color scheme picker with modal
 */
export default function ColorSchemePicker({
  templateTheme,
  selectedScheme,
  onSchemeChange,
}: ColorSchemePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Don't render if template doesn't support color customization
  if (!supportsColorCustomization(templateTheme)) {
    return null;
  }

  const availableSchemes = getAvailableColorSchemes(templateTheme);
  const selectedSchemeData = availableSchemes.find(s => s.id === selectedScheme);

  const handleSelectScheme = (schemeId: string) => {
    onSchemeChange(schemeId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Premium Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 dark:from-emerald-900/30 dark:to-teal-900/30 backdrop-blur-sm border border-emerald-200/60 dark:border-emerald-700/60 rounded-2xl hover:border-emerald-400 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 hover:scale-105"
      >
        {/* Color preview circle */}
        {selectedSchemeData && (
          <div
            className="w-6 h-6 rounded-lg shadow-md transition-transform duration-300 group-hover:rotate-12"
            style={{
              background: `linear-gradient(135deg, ${selectedSchemeData.primary} 0%, ${selectedSchemeData.primaryLight} 100%)`
            }}
          />
        )}
        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
          {selectedSchemeData?.name || 'Color'}
        </span>
        <svg className="w-4 h-4 text-emerald-500 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Premium Modal - Rendered via Portal */}
      {isOpen && typeof window !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-3xl overflow-hidden animate-scale-in shadow-[0_0_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_0_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-black/5 dark:ring-white/10">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Choose Color Scheme</h2>
                  <p className="text-emerald-100 text-sm">Select a color palette for your resume</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 flex items-center justify-center hover:rotate-90"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Color Schemes Grid */}
            <div className="p-8 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {availableSchemes.map((scheme) => {
                  const isSelected = selectedScheme === scheme.id;

                  return (
                    <button
                      key={scheme.id}
                      type="button"
                      onClick={() => handleSelectScheme(scheme.id)}
                      className={`
                        group relative p-4 rounded-2xl transition-all duration-300 hover:scale-105
                        ${isSelected
                          ? 'ring-4 ring-emerald-500 dark:ring-emerald-400 scale-105 shadow-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20'
                          : 'ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-emerald-300 dark:hover:ring-emerald-600 hover:shadow-xl bg-white dark:bg-gray-900'
                        }
                      `}
                    >
                      {/* Color preview */}
                      <div className="relative mb-3">
                        <div
                          className="w-full h-20 rounded-xl shadow-lg transition-transform duration-300 group-hover:rotate-3"
                          style={{
                            background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 50%, ${scheme.primaryLighter} 100%)`
                          }}
                        />
                        {/* Glow effect on selected */}
                        {isSelected && (
                          <div
                            className="absolute inset-0 rounded-xl blur-xl opacity-40 pointer-events-none"
                            style={{
                              background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                            }}
                          />
                        )}
                        {/* Checkmark for selected */}
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg">
                            <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Scheme info */}
                      <div className="text-left">
                        <h3 className={`font-bold text-sm mb-1 ${isSelected ? 'text-emerald-700 dark:text-emerald-300' : 'text-gray-900 dark:text-gray-100'}`}>
                          {scheme.name}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                          {scheme.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

