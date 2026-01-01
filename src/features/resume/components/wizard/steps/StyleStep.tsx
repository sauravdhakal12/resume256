'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../components/StepWrapper';
import TemplateSelector from '@/features/resume/components/templates/components/TemplateSelector';
import HorizontalColorSchemePicker from '@/features/resume/components/customization/HorizontalColorSchemePicker';
import { supportsColorCustomization, TEMPLATE_COLOR_CONFIGS } from '@/features/resume/schemes/resume-colors';
import { templateSupportsAnimations } from '@/features/resume/utils/template-metadata';

export default function StyleStep({
  onNext,
  onBack,
  isFirst,
  isLast,
  theme = 'professional',
  colorScheme = 'default',
  animationEnabled = true,
  onThemeChange,
  onColorSchemeChange,
  onAnimationEnabledChange,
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
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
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

        {/* Animation Toggle */}
        {templateSupportsAnimations(theme) && (
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
              Animations
            </label>
            <button
              type="button"
              onClick={() => onAnimationEnabledChange?.(!animationEnabled)}
              aria-pressed={animationEnabled}
              className={`
                w-full flex items-center justify-between px-4 py-3 rounded-2xl border transition-all duration-200
                ${animationEnabled
                  ? 'bg-gradient-to-r from-brand-accent-bg to-brand-primary-bg border-brand-accent/30 text-gray-900 dark:text-gray-100'
                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                }
                hover:shadow-lg
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${animationEnabled ? 'bg-brand-accent text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="font-bold text-sm">{animationEnabled ? 'On' : 'Off'}</div>
                  <div className="text-xs opacity-80">Subtle motion in the live preview (PDF export stays static)</div>
                </div>
              </div>
              <div className={`w-12 h-7 rounded-full transition-colors duration-200 ${animationEnabled ? 'bg-brand-accent' : 'bg-gray-300 dark:bg-gray-700'}`}>
                <div className={`w-6 h-6 bg-white rounded-full shadow transform transition-transform duration-200 mt-0.5 ${animationEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </button>
          </div>
        )}
      </div>
    </StepWrapper>
  );
}
