'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import TemplateSelector from '@/components/templates/components/TemplateSelector';
import ColorSchemePicker from '@/components/theming/ColorSchemePicker';
import LiveResumePreview from '@/components/editor/LiveResumePreview';
import { supportsColorCustomization } from '@/lib/resume-colors';

export default function StyleStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
  theme = 'professional',
  colorScheme = 'default',
  onThemeChange,
  onColorSchemeChange,
}: StepComponentProps) {
  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextLabel="Finish & Save"
      stepId="style"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        </div>
        <div className="flex-1 pt-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
            Style Your Resume
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose a template and customize the appearance of your resume
          </p>
        </div>
      </div>

      <div className="flex gap-6 h-full">
        {/* Left Panel - Style Controls */}
        <div className="flex-1 overflow-y-auto pr-4 space-y-6">
          {/* Template Selection */}
          <div>
            <TemplateSelector
              selectedTheme={theme}
              onThemeChange={(newTheme) => {
                onThemeChange?.(newTheme);
                // Reset color scheme to default when changing templates
                if (!supportsColorCustomization(newTheme)) {
                  onColorSchemeChange?.('default');
                }
              }}
            />
          </div>

          {/* Color Scheme Selection (only if supported) */}
          {supportsColorCustomization(theme) && (
            <div>
              <ColorSchemePicker
                templateTheme={theme}
                selectedScheme={colorScheme}
                onSchemeChange={(newScheme) => {
                  onColorSchemeChange?.(newScheme);
                }}
              />
            </div>
          )}
        </div>

        {/* Right Panel - Live Preview */}
        <div className="w-[450px] flex-shrink-0">
          <div className="sticky top-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 text-white">
                <h3 className="font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Live Preview
                </h3>
                <p className="text-xs text-purple-100 mt-0.5">
                  Updates in real-time as you customize
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900">
                <div className="aspect-[8.5/11] bg-white overflow-hidden">
                  <LiveResumePreview
                    content={content}
                    theme={theme}
                    colorScheme={colorScheme}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}
