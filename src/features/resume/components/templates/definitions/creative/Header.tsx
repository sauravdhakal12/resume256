import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    const photoConfig = getTemplatePhotoConfig('creative');

    return (
        <header
            className="relative text-white p-8 rounded-2xl mb-8 overflow-hidden"
            style={{
                backgroundImage: `linear-gradient(to right, ${colors.headerGradientStart}, ${colors.headerGradientMid}, ${colors.headerGradientEnd})`,
                WebkitPrintColorAdjust: 'exact'
            }}
        >
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-white opacity-10 rounded-full"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white opacity-10 rounded-full"></div>
            <div className="relative z-10 flex items-center gap-6">
                {/* Profile Photo */}
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: '4px solid rgba(255, 255, 255, 0.9)',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                    }}
                />
                <div className="flex-1">
                    <h1 className="text-5xl font-bold mb-1 tracking-tight">{contact.name}</h1>
                    {contact.title && (
                        <p className="text-lg opacity-90 mb-3 font-medium">{contact.title}</p>
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                        {contact.email && (
                            <a href={`mailto:${contact.email}`} className="hover:underline">
                                {contact.email}
                            </a>
                        )}
                        {contact.phone && <span>{contact.phone}</span>}
                        {contact.location && <span>{contact.location}</span>}
                        {contact.linkedin && (
                            <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        )}
                        {contact.github && (
                            <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        )}
                        {contact.website && (
                            <a href={normalizeUrl(contact.website)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                {formatUrlForDisplay(contact.website)}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
