'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Textarea } from '@/components/ui';

export default function SummaryStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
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
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg">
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
              <span className={`font-medium ${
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

        {/* Tips */}
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl">
            <svg className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <div className="text-sm text-purple-800 dark:text-purple-300">
              <p className="font-semibold mb-1">💡 What to include:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Years of experience and your role</li>
                <li>Key technical skills or expertise</li>
                <li>What makes you unique or passionate</li>
                <li>Quantifiable achievements (if possible)</li>
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
            <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="text-sm text-amber-800 dark:text-amber-300">
              <p className="font-semibold mb-1">⚠️ Avoid:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Generic phrases like "hard worker" or "team player"</li>
                <li>Personal information (age, marital status, etc.)</li>
                <li>Overly long paragraphs - keep it concise</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}

