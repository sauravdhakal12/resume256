import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';
import { SidebarProColors } from './types';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: SidebarProColors;
}

/**
 * Header section with gradient background, profile photo, name, title, and contact links
 */
export default function Header({ contact, colors }: HeaderProps) {
    const photoConfig = getTemplatePhotoConfig('sidebarpro');

    return (
        <header
            className="text-white p-8"
            style={{ background: `linear-gradient(135deg, ${colors.sidebarBgFrom} 0%, ${colors.sidebarBgTo} 100%)` }}
        >
            <div className="flex items-center gap-6">
                {/* Profile Photo */}
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: '3px solid rgba(255, 255, 255, 0.8)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                    }}
                />
                <div className="flex-1">
                    <h1 className="text-[2.5rem] font-normal tracking-wide mb-1">
                        {contact.name.split(' ')[0]} <span className="font-bold">{contact.name.split(' ').slice(1).join(' ')}</span>
                    </h1>
                    {contact.title && (
                        <p className="text-base opacity-90 mb-2 font-medium">{contact.title}</p>
                    )}
                    <ContactLinks contact={contact} />
                </div>
            </div>
        </header>
    );
}

interface ContactLinksProps {
    contact: ResumeContent['contact'];
}

function ContactLinks({ contact }: ContactLinksProps) {
    return (
        <div className="flex flex-wrap gap-3 text-sm font-normal">
            {contact.email && (
                <a href={`mailto:${contact.email}`} className="hover:text-gray-300">
                    {contact.email}
                </a>
            )}
            {contact.phone && <span>{contact.phone}</span>}
            {contact.linkedin && (
                <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                    {formatUrlForDisplay(contact.linkedin)}
                </a>
            )}
            {contact.github && (
                <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                    {formatUrlForDisplay(contact.github)}
                </a>
            )}
        </div>
    );
}
