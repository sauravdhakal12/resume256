'use client';

import { ResumeTheme } from '@/lib/types';
import { getAvailableColorSchemes, supportsColorCustomization } from '@/lib/resume-colors';

interface ColorSchemePickerProps {
  templateTheme: ResumeTheme;
  selectedScheme: string | null;
  onSchemeChange: (schemeId: string) => void;
}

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
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Color Scheme
      </label>
      <div className="flex flex-wrap gap-3">
        {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;

          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              className={`
                rounded-full transition-all duration-200
                ${isSelected
                  ? 'ring-4 ring-blue-500 scale-110 shadow-lg'
                  : 'ring-2 ring-gray-300 dark:ring-gray-600 hover:ring-blue-400 hover:scale-105'
                }
              `}
              title={`${scheme.name} - ${scheme.description}`}
            >
              {/* Color circle with gradient */}
              <div
                className="w-10 h-10 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${scheme.primary} 0%, ${scheme.primaryLight} 100%)`
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

