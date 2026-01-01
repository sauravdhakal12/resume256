import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    const photoConfig = getTemplatePhotoConfig('corporate');

    return (
        <header className="pb-6 mb-8 border-b-4" style={{ borderColor: colors.primary }}>
            <div className="flex items-start gap-6">
                {/* Profile Photo */}
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: `2px solid ${colors.primary}`,
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    }}
                />
                <div className="flex-1">
                    <h1 className="text-[2.5rem] font-bold mb-1 tracking-tight leading-tight" style={{ fontFamily: 'serif', color: colors.sectionHeaderText }}>
                        {contact.name}
                    </h1>
                    {contact.title && (
                        <p className="text-lg text-gray-600 mb-3 font-medium" style={{ fontFamily: 'serif' }}>{contact.title}</p>
                    )}

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
                        {contact.email && (
                            <a
                                href={`mailto:${contact.email}`}
                                className="font-normal transition-colors"
                                style={{ color: 'inherit' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                            >
                                {contact.email}
                            </a>
                        )}
                        {contact.phone && <span className="font-normal">{contact.phone}</span>}
                        {contact.location && <span className="font-normal">{contact.location}</span>}
                        {contact.linkedin && (
                            <a
                                href={normalizeUrl(contact.linkedin)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-normal transition-colors"
                                style={{ color: 'inherit' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                            >
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        )}
                        {contact.github && (
                            <a
                                href={normalizeUrl(contact.github)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-normal transition-colors"
                                style={{ color: 'inherit' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                            >
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        )}
                        {contact.website && (
                            <a
                                href={normalizeUrl(contact.website)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-normal transition-colors"
                                style={{ color: 'inherit' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                            >
                                {formatUrlForDisplay(contact.website)}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
