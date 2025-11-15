'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input } from '@/components/ui';

export default function ContactStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
}: StepComponentProps) {
  const updateContact = (field: string, value: string) => {
    onUpdate({
      ...content,
      contact: { ...content.contact, [field]: value },
    });
  };

  const isValid = content.contact.name.trim() !== '' && content.contact.email.trim() !== '';

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextDisabled={!isValid}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Let's start with your contact information
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This helps employers reach you. We'll keep it professional and clean.
            </p>
          </div>
        </div>

        {/* Pro Tip - Moved to top for better visibility */}
        <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm text-blue-800 dark:text-blue-300">
            <p className="font-semibold mb-1">💡 Pro Tip</p>
            <p>Use a professional email address. Avoid nicknames or outdated email providers.</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50">
          <div className="space-y-5">
            {/* Required Fields */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                placeholder="e.g., Sarah Chen"
                value={content.contact.name}
                onChange={(e) => updateContact('name', e.target.value)}
                fullWidth
                required
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={content.contact.email}
                onChange={(e) => updateContact('email', e.target.value)}
                fullWidth
                required
              />
            </div>

            {/* Optional Fields */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">
                Optional (but recommended)
              </p>

              <div className="space-y-4">
                <Input
                  type="tel"
                  placeholder="Phone: +1 (555) 123-4567"
                  value={content.contact.phone || ''}
                  onChange={(e) => updateContact('phone', e.target.value)}
                  fullWidth
                />

                <Input
                  type="text"
                  placeholder="Location: San Francisco, CA"
                  value={content.contact.location || ''}
                  onChange={(e) => updateContact('location', e.target.value)}
                  fullWidth
                />

                <Input
                  type="url"
                  placeholder="LinkedIn: linkedin.com/in/yourname"
                  value={content.contact.linkedin || ''}
                  onChange={(e) => updateContact('linkedin', e.target.value)}
                  fullWidth
                />

                <Input
                  type="url"
                  placeholder="GitHub: github.com/yourname"
                  value={content.contact.github || ''}
                  onChange={(e) => updateContact('github', e.target.value)}
                  fullWidth
                />

                <Input
                  type="url"
                  placeholder="Website: yourwebsite.com"
                  value={content.contact.website || ''}
                  onChange={(e) => updateContact('website', e.target.value)}
                  fullWidth
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}

