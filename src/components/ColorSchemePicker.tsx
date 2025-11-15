'use client';

import { ResumeTheme } from '@/lib/types';
import { getAvailableColorSchemes, supportsColorCustomization } from '@/lib/resume-colors';

interface ColorSchemePickerProps {
  templateTheme: ResumeTheme;
  selectedScheme: string | null;
  onSchemeChange: (schemeId: string) => void;
}

/**
 * Premium color scheme picker with elegant animations
 */
export default function ColorSchemePicker({
  templateTheme,
  selectedScheme,
  onSchemeChange,
}: ColorSchemePickerProps) {
  // Don't render if template doesn't support color customization
  if (!supportsColorCustomization(templateTheme)) {
    return null;
  }

  const availableSchemes = getAvailableColorSchemes(templateTheme);

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;

          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              className={`
                group relative rounded-2xl transition-all duration-300 hover:scale-105
                ${isSelected
                  ? 'ring-4 ring-black dark:ring-white scale-105 shadow-2xl'
                  : 'ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-gray-300 dark:hover:ring-gray-600 hover:shadow-xl'
                }
              `}
              title={`${scheme.name} - ${scheme.description}`}
            >
              {/* Premium color circle with gradient and glow */}
              <div className="relative">
                <div
                  className="w-14 h-14 rounded-2xl shadow-lg transition-transform duration-300 group-hover:rotate-6"
                  style={{
                    background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                  }}
                />
                {/* Subtle glow effect on selected */}
                {isSelected && (
                  <div
                    className="absolute inset-0 rounded-2xl blur-lg opacity-30 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                    }}
                  />
                )}

              </div>
              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900/95 dark:bg-gray-800/95 backdrop-blur-sm text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-xl">
                {scheme.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 bg-gray-900/95 dark:bg-gray-800/95 rotate-45"></div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

