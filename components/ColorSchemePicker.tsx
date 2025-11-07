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
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Color Scheme
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {availableSchemes.map((scheme) => {
          const isSelected = selectedScheme === scheme.id;
          
          return (
            <button
              key={scheme.id}
              type="button"
              onClick={() => onSchemeChange(scheme.id)}
              className={`
                relative group rounded-lg overflow-hidden transition-all duration-200
                ${isSelected 
                  ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-800 shadow-lg scale-105' 
                  : 'ring-1 ring-gray-300 dark:ring-gray-600 hover:ring-2 hover:ring-blue-400 hover:scale-102 shadow-sm'
                }
              `}
              title={scheme.description}
            >
              {/* Color preview */}
              <div className="h-20 flex">
                {/* Sidebar color preview (left 1/3) */}
                <div 
                  className="w-1/3"
                  style={{
                    background: `linear-gradient(to bottom, ${scheme.sidebarBgFrom}, ${scheme.sidebarBgTo})`
                  }}
                />
                {/* Main content area with accent color (right 2/3) */}
                <div className="w-2/3 bg-white flex items-center justify-center p-2">
                  <div className="space-y-1.5 w-full">
                    {/* Simulated text lines with accent color */}
                    <div 
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: scheme.primary, width: '80%' }}
                    />
                    <div 
                      className="h-1 rounded-full"
                      style={{ backgroundColor: scheme.primaryLight, width: '60%' }}
                    />
                    <div 
                      className="h-1 rounded-full"
                      style={{ backgroundColor: scheme.primaryLighter, width: '70%' }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Scheme name */}
              <div className={`
                px-3 py-2 text-xs font-semibold text-center
                ${isSelected 
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' 
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }
              `}>
                {scheme.name}
              </div>
              
              {/* Selected checkmark */}
              {isSelected && (
                <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1 shadow-lg">
                  <svg 
                    className="w-3 h-3 text-white" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="3" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Description of selected scheme */}
      {selectedScheme && (
        <p className="text-xs text-gray-600 dark:text-gray-400 italic">
          {availableSchemes.find(s => s.id === selectedScheme)?.description}
        </p>
      )}
    </div>
  );
}

