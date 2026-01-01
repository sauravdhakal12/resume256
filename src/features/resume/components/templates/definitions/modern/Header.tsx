import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    const photoConfig = getTemplatePhotoConfig('modern');

    return (
        <header
            className="text-white p-8 rounded-2xl mb-8"
            style={{
                backgroundImage: `linear-gradient(to right, ${colors.sidebarBgFrom}, ${colors.primary}, ${colors.sidebarBgTo})`,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}
        >
            <div className="flex items-center justify-between gap-6">
                <div className="flex-1">
                    <h1 className="text-[2.75rem] font-bold mb-1 tracking-tight leading-tight">{contact.name}</h1>
                    {contact.title && (
                        <p className="text-lg opacity-90 mb-3 font-medium">{contact.title}</p>
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                        {contact.email && (
                            <a href={`mailto:${contact.email}`} className="hover:opacity-80 transition-opacity font-normal">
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
                                className="hover:opacity-80 transition-opacity font-normal"
                            >
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        )}
                        {contact.github && (
                            <a
                                href={normalizeUrl(contact.github)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:opacity-80 transition-opacity font-normal"
                            >
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        )}
                    </div>
                </div>
                {/* Profile Photo */}
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: '3px solid rgba(255, 255, 255, 0.9)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                    }}
                />
            </div>
        </header>
    );
}
