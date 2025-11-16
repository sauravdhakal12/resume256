'use client';

import { ResumeTheme } from '@/lib/types';
import { getAvailableColorSchemes, supportsColorCustomization } from '@/lib/resume-colors';

interface HorizontalColorSchemePickerProps {
  templateTheme: ResumeTheme;
  selectedScheme: string;
  onSchemeChange: (schemeId: string) => void;
}

/**
 * Horizontal color scheme picker for demo page
 * Displays color schemes in a compact horizontal row without names
 */
export default function HorizontalColorSchemePicker({
  templateTheme,
  selectedScheme,
  onSchemeChange,
}: HorizontalColorSchemePickerProps) {
  // Don't render if template doesn't support color customization
  if (!supportsColorCustomization(templateTheme)) {
    return null;
  }

  const availableSchemes = getAvailableColorSchemes(templateTheme);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;
          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              title={scheme.name}
              className={`
                flex-shrink-0 group relative p-2 rounded-xl transition-all duration-200
                ${isSelected
                  ? 'ring-2 ring-emerald-500 dark:ring-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 scale-105'
                  : 'ring-1 ring-gray-200 dark:ring-gray-600 hover:ring-emerald-300 dark:hover:ring-emerald-600 bg-white dark:bg-gray-900/50'
                }
              `}
            >
              {/* Color preview circle */}
              <div
                className="w-12 h-12 rounded-lg shadow-md transition-transform duration-200 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                }}
              />
              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
    </div>
  );
}
