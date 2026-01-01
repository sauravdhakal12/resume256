'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../components/StepWrapper';
import { Input } from '@/components/ui';
import ProfilePhotoUploader from '@/features/resume/components/editor/form-controls/ProfilePhotoUploader';
import { ProfilePhoto } from '@/lib/types';
import { templateSupportsProfilePhoto } from '@/features/resume/utils/template-metadata';

export default function ContactStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
  tipsOpen,
  setTipsOpen,
  theme = 'professional',
}: StepComponentProps) {
  const updateContact = (field: string, value: string) => {
    onUpdate({
      ...content,
      contact: { ...content.contact, [field]: value },
    });
  };

  const updateProfilePhoto = (photo: ProfilePhoto | undefined) => {
    onUpdate({
      ...content,
      contact: { ...content.contact, profilePhoto: photo },
    });
  };

  const showProfilePhotoUploader = templateSupportsProfilePhoto(theme);

  const isValid = content.contact.name.trim() !== '' && content.contact.email.trim() !== '';

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextDisabled={!isValid}
      stepId="contact"
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Let{"'"}s start with your contact information
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This helps employers reach you. We{"'"}ll keep it professional and clean.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50">
          <div className="space-y-5">
            {/* Profile Photo Uploader - only shown for supported templates */}
            {showProfilePhotoUploader && (
              <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
                <ProfilePhotoUploader
                  photo={content.contact.profilePhoto}
                  theme={theme}
                  onPhotoChange={updateProfilePhoto}
                />
              </div>
            )}

            {/* Required Fields */}
            <div>
              <Input
                type="text"
                placeholder="Full Name"
                value={content.contact.name}
                onChange={(e) => updateContact('name', e.target.value)}
                fullWidth
                required
                autoFocus
              />
            </div>

            <div>
              <Input
                type="text"
                placeholder="Professional Title (e.g., Senior Software Engineer)"
                value={content.contact.title || ''}
                onChange={(e) => updateContact('title', e.target.value)}
                fullWidth
              />
            </div>

            <div>
              <Input
                type="email"
                placeholder="Email Address"
                value={content.contact.email}
                onChange={(e) => updateContact('email', e.target.value)}
                fullWidth
                required
              />
            </div>

            {/* Optional Fields */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">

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

