import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    const photoConfig = getTemplatePhotoConfig('cyberpunk');

    return (
        <header className="relative bg-gradient-to-r from-gray-900 via-brand-accent-hover/50 to-gray-900 border-2 p-8 mb-8 overflow-hidden"
            style={{ borderColor: colors.primary }}>
            {/* Glitch effect background lines */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-px" style={{ backgroundColor: colors.primary }}></div>
                <div className="absolute top-1/4 left-0 w-full h-px" style={{ backgroundColor: colors.accent2 }}></div>
                <div className="absolute top-1/2 left-0 w-full h-px" style={{ backgroundColor: colors.primary }}></div>
                <div className="absolute top-3/4 left-0 w-full h-px" style={{ backgroundColor: colors.accent2 }}></div>
            </div>

            <div className="relative z-10 flex items-center gap-6">
                {/* Profile Photo with neon glow */}
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: `3px solid ${colors.primary}`,
                        boxShadow: `0 0 20px ${colors.primary}80, 0 0 40px ${colors.primary}40`,
                    }}
                />
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.primary }}></div>
                        <h1 className="text-[3rem] font-bold text-transparent bg-clip-text tracking-tight leading-tight uppercase"
                            style={{
                                backgroundImage: `linear-gradient(to right, ${colors.primaryLight}, ${colors.accent2Dark}, ${colors.primaryLight})`,
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text'
                            }}>
                            {contact.name}
                        </h1>
                        <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.accent2 }}></div>
                    </div>
                    {contact.title && (
                        <p className="text-sm font-mono mb-3 ml-5" style={{ color: colors.accent2Dark }}>&gt;&gt; {contact.title}</p>
                    )}

                    <div className="flex flex-wrap gap-4 text-sm font-mono">
                        {contact.email && (
                            <a href={`mailto:${contact.email}`} className="transition-colors border-b"
                                style={{
                                    color: colors.primaryLight,
                                    borderColor: `${colors.primary}80`
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                                &gt; {contact.email}
                            </a>
                        )}
                        {contact.phone && <span style={{ color: colors.accent2Dark }}>[{contact.phone}]</span>}
                        {contact.location && <span style={{ color: colors.primaryLight }}>📍 {contact.location}</span>}
                        {contact.linkedin && (
                            <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                                style={{ color: colors.primaryLight }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        )}
                        {contact.github && (
                            <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                                style={{ color: colors.accent2Dark }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.accent2 || ''}
                                onMouseLeave={(e) => e.currentTarget.style.color = colors.accent2Dark || ''}>
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        )}
                        {contact.website && (
                            <a href={normalizeUrl(contact.website)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                                style={{ color: colors.primaryLight }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                                {formatUrlForDisplay(contact.website)}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
