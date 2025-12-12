import { ResumeContent } from '@/lib/types';
import ProfilePhotoDisplay from '../../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/lib/template-metadata';
import { ExecutiveColors } from './types';

interface SidebarHeaderProps {
    contact: ResumeContent['contact'];
    colors: ExecutiveColors;
}

/**
 * Sidebar header with profile photo, name, title, and gradient divider
 */
export default function SidebarHeader({ contact, colors }: SidebarHeaderProps) {
    const photoConfig = getTemplatePhotoConfig('executive');

    return (
        <>
            {/* Profile Photo */}
            <div className="mb-6 flex justify-center">
                <ProfilePhotoDisplay
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    style={{
                        border: `3px solid ${colors.primary}`,
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
                    }}
                />
            </div>

            <div className="mb-10">
                <h1 className="text-[1.75rem] font-bold mb-1 leading-tight tracking-tight">{contact.name}</h1>
                {contact.title && (
                    <p className="text-sm opacity-90 mb-2 font-medium">{contact.title}</p>
                )}
                <div
                    className="h-1.5 w-20 rounded-full mb-6"
                    style={{
                        background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
                    }}
                ></div>
            </div>
        </>
    );
}
