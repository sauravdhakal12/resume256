'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import TemplateSelector from '@/components/templates/components/TemplateSelector';
import HorizontalColorSchemePicker from '@/components/theming/HorizontalColorSchemePicker';
import { supportsColorCustomization, TEMPLATE_COLOR_CONFIGS } from '@/lib/resume-colors';

export default function StyleStep({
  onNext,
  onBack,
  isFirst,
  isLast,
  theme = 'professional',
  colorScheme = 'default',
  onThemeChange,
  onColorSchemeChange,
  tipsOpen,
  setTipsOpen,
}: StepComponentProps) {
  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextLabel="Finish & Save"
      stepId="style"
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        </div>
        <div className="flex-1 pt-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
            Style Your Resume
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose a template and customize the appearance. Check the live preview on the right!
          </p>
        </div>
      </div>

      {/* Style Controls - Preview is now always visible on the right */}
      <div className="space-y-6">
        {/* Template Selection */}
        <div>
          <TemplateSelector
            selectedTheme={theme}
            onThemeChange={(newTheme) => {
              onThemeChange?.(newTheme);
              // Set the default color scheme for the new template
              const templateConfig = TEMPLATE_COLOR_CONFIGS[newTheme];
              if (templateConfig.supportsCustomColors && templateConfig.defaultScheme) {
                onColorSchemeChange?.(templateConfig.defaultScheme);
              } else {
                onColorSchemeChange?.('default');
              }
            }}
          />
        </div>

        {/* Color Scheme Selection (only if supported) */}
        {supportsColorCustomization(theme) && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Color Scheme
            </label>
            <HorizontalColorSchemePicker
              templateTheme={theme}
              selectedScheme={colorScheme || 'default'}
              onSchemeChange={(newScheme) => {
                onColorSchemeChange?.(newScheme);
              }}
            />
          </div>
        )}
      </div>
    </StepWrapper>
  );
}
