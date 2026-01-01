'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../components/StepWrapper';
import { Textarea } from '@/components/ui';

export default function SummaryStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
  tipsOpen,
  setTipsOpen,
}: StepComponentProps) {
  const updateSummary = (value: string) => {
    onUpdate({ ...content, summary: value });
  };

  const wordCount = content.summary.trim().split(/\s+/).filter(Boolean).length;
  const isGoodLength = wordCount >= 20 && wordCount <= 100;

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      showSkip={true}
      onSkip={onNext}
      stepId="summary"
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Tell us about yourself
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Write a brief professional summary that highlights your key strengths and experience.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50">
          <div className="space-y-4">
            <Textarea
              placeholder="Example: Experienced software engineer with 5+ years building scalable web applications. Specialized in React, Node.js, and cloud architecture. Passionate about clean code and mentoring junior developers."
              value={content.summary}
              onChange={(e) => updateSummary(e.target.value)}
              rows={6}
              fullWidth
              autoFocus
            />

            {/* Word Count Indicator */}
            <div className="flex items-center justify-between text-sm">
              <span className={`font-normal ${
                wordCount === 0 ? 'text-gray-400 dark:text-gray-500' :
                isGoodLength ? 'text-success' :
                wordCount < 20 ? 'text-warning' :
                'text-warning'
              }`}>
                {wordCount} words
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                Recommended: 20-100 words
              </span>
            </div>
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}

