import { ResumeContent, ResumeTheme, ProfilePhoto } from '@/lib/types';
import { Input } from '@/components/ui';
import ProfilePhotoUploader from '../form-controls/ProfilePhotoUploader';
import { Feature, isFeatureEnabled } from '@/lib/config/features';
import { templateSupportsProfilePhoto } from '@/features/resume/utils/template-metadata';

interface ContactSectionProps {
    contact: ResumeContent['contact'];
    theme: ResumeTheme;
    onUpdate: (field: string, value: string) => void;
    onPhotoChange: (photo: ProfilePhoto | undefined) => void;
}

export default function ContactSection({ contact, theme, onUpdate, onPhotoChange }: ContactSectionProps) {
    const showProfilePhotoUploader = isFeatureEnabled(Feature.PROFILE_PHOTO) &&
        templateSupportsProfilePhoto(theme);

    return (
        <section id="contact" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">Contact Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    type="text"
                    placeholder="Full Name *"
                    value={contact.name}
                    onChange={(e) => onUpdate('name', e.target.value)}
                    fullWidth
                    required
                />
                <Input
                    type="text"
                    placeholder="Professional Title (e.g., Senior Software Engineer)"
                    value={contact.title || ''}
                    onChange={(e) => onUpdate('title', e.target.value)}
                    fullWidth
                />
                <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={contact.email}
                    onChange={(e) => onUpdate('email', e.target.value)}
                    fullWidth
                    required
                />
                <Input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={contact.phone}
                    onChange={(e) => onUpdate('phone', e.target.value)}
                    fullWidth
                />
                <Input
                    type="text"
                    placeholder="Location"
                    value={contact.location}
                    onChange={(e) => onUpdate('location', e.target.value)}
                    fullWidth
                />
                <Input
                    type="url"
                    placeholder="linkedin.com/in/yourname"
                    value={contact.linkedin}
                    onChange={(e) => onUpdate('linkedin', e.target.value)}
                    fullWidth
                />
                <Input
                    type="url"
                    placeholder="github.com/yourname"
                    value={contact.github}
                    onChange={(e) => onUpdate('github', e.target.value)}
                    fullWidth
                />
                <Input
                    type="url"
                    placeholder="yourwebsite.com"
                    value={contact.website}
                    onChange={(e) => onUpdate('website', e.target.value)}
                    fullWidth
                    className="md:col-span-2"
                />
                <div className="md:col-span-2">
                    <Input
                        type="url"
                        placeholder="Video Introduction URL (e.g., https://youtube.com/watch?v=...)"
                        value={contact.videoUrl || ''}
                        onChange={(e) => onUpdate('videoUrl', e.target.value)}
                        fullWidth
                    />
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        Optional: Add a video introduction from YouTube, Vimeo, Loom, or a direct link
                    </p>
                </div>
            </div>

            {showProfilePhotoUploader && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <ProfilePhotoUploader
                        photo={contact.profilePhoto}
                        theme={theme}
                        onPhotoChange={onPhotoChange}
                    />
                </div>
            )}
        </section>
    );
}
