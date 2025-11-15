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
      <div className="flex flex-wrap gap-2">
        {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;

          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              className={`
                group relative rounded-xl transition-all duration-300 hover:scale-105
                ${isSelected
                  ? 'ring-3 ring-black dark:ring-white scale-105 shadow-xl'
                  : 'ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-gray-300 dark:hover:ring-gray-600 hover:shadow-lg'
                }
              `}
              title={`${scheme.name} - ${scheme.description}`}
            >
              {/* Compact color circle with gradient */}
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-xl shadow-md transition-transform duration-300 group-hover:rotate-6"
                  style={{
                    background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                  }}
                />
                {/* Subtle glow effect on selected */}
                {isSelected && (
                  <div
                    className="absolute inset-0 rounded-xl blur-md opacity-30 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                    }}
                  />
                )}

              </div>
              {/* Compact tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-gray-900/95 dark:bg-gray-800/95 backdrop-blur-sm text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg">
                {scheme.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-0.5 w-1.5 h-1.5 bg-gray-900/95 dark:bg-gray-800/95 rotate-45"></div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

