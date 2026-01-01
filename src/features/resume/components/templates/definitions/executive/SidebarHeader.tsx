import { ResumeContent } from '@/lib/types';
import { AnimatedPhoto } from '@/components/ui/animations';
import { useAnimation } from '@/lib/animations/animation-context';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';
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
    const { enabled, getAnimationProps } = useAnimation();
    const headerAnim = getAnimationProps('header');

    return (
        <>
            {/* Profile Photo */}
            <div className="mb-6 flex justify-center">
                <AnimatedPhoto
                    photo={contact.profilePhoto}
                    name={contact.name}
                    config={photoConfig}
                    enabled={enabled}
                    colors={{
                        primary: colors.primary,
                        primaryLight: colors.primaryLight,
                        primaryLighter: colors.primaryLighter,
                    }}
                />
            </div>

            <div
                className={`mb-10 ${headerAnim.className}`}
                style={headerAnim.style}
            >
                <h1 className="text-[1.75rem] font-bold mb-1 leading-tight tracking-tight">{contact.name}</h1>
                {contact.title && (
                    <p className="text-sm opacity-90 mb-2 font-medium">{contact.title}</p>
                )}
                <div
                    className={`h-1.5 w-20 rounded-full mb-6 ${getAnimationProps('border', { delay: 0.3 }).className}`}
                    style={{
                        background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`,
                        ...getAnimationProps('border', { delay: 0.3 }).style
                    }}
                ></div>
            </div>
        </>
    );
}
