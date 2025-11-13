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
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Color Scheme</h4>
      </div>
      <div className="flex flex-wrap gap-4">
        {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;

          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              className={`
                group relative rounded-2xl transition-all duration-300 hover:scale-110
                ${isSelected
                  ? 'ring-4 ring-purple-500 dark:ring-purple-400 scale-110 shadow-2xl'
                  : 'ring-2 ring-gray-200 dark:ring-gray-600 hover:ring-purple-300 dark:hover:ring-purple-500 hover:shadow-xl'
                }
              `}
              title={`${scheme.name} - ${scheme.description}`}
            >
              {/* Premium color circle with gradient and glow */}
              <div className="relative">
                <div
                  className="w-14 h-14 rounded-2xl shadow-lg transition-transform duration-300 group-hover:rotate-12"
                  style={{
                    background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                  }}
                />
                {/* Glow effect on selected */}
                {isSelected && (
                  <div
                    className="absolute inset-0 rounded-2xl blur-md opacity-50 animate-pulse pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                    }}
                  />
                )}
                {/* Checkmark for selected */}
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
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
      {/* Selected scheme name */}
      {selectedScheme && (
        <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
          Selected: <span className="text-purple-600 dark:text-purple-400 font-semibold">
            {availableSchemes.find(s => s.id === selectedScheme)?.name}
          </span>
        </div>
      )}
    </div>
  );
}

