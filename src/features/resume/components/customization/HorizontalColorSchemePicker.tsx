'use client';

import { ResumeTheme } from '@/lib/types';
import { getAvailableColorSchemes, supportsColorCustomization } from '@/features/resume/schemes/resume-colors';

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
    <div className="flex items-center gap-3 flex-wrap">
      {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;
          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              title={scheme.name}
              className={`
                group relative p-2 rounded-xl transition-all duration-200 flex-shrink-0
                ${isSelected
                  ? 'ring-2 ring-brand-accent dark:ring-brand-accent-light bg-brand-accent/10 dark:bg-brand-accent/20'
                  : 'ring-1 ring-gray-200 dark:ring-gray-600 hover:ring-brand-accent/50 dark:hover:ring-brand-accent/60 bg-white dark:bg-gray-900/50'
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
            </button>
          );
        })}
    </div>
  );
}
