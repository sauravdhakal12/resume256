import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import SidebarHeading from './SidebarHeading';
import { ExecutiveColors } from './types';
import { AnimatedLink } from '@/components/ui/animations';
import { useAnimation } from '@/lib/animations/animation-context';

interface ContactSectionProps {
    contact: ResumeContent['contact'];
    colors: ExecutiveColors;
}

/**
 * Contact section for sidebar with hover effects
 */
export default function ContactSection({ contact, colors }: ContactSectionProps) {
    const { enabled, getAnimationProps } = useAnimation();

    return (
        <section className="mb-10">
            <SidebarHeading title="Contact" colors={colors} />
            <div className="space-y-3 text-sm leading-relaxed">
                {contact.email && (
                    <div
                        className={enabled ? 'resume-animate-item' : ''}
                        style={enabled ? { animationDelay: '0.1s' } : {}}
                    >
                        <AnimatedLink
                            href={`mailto:${contact.email}`}
                            enabled={enabled}
                            hoverColor={colors.primaryLighter}
                            className="break-words"
                        >
                            {contact.email}
                        </AnimatedLink>
                    </div>
                )}
                {contact.phone && (
                    <div
                        className={`font-normal ${enabled ? 'resume-animate-item' : ''}`}
                        style={enabled ? { animationDelay: '0.2s' } : {}}
                    >
                        {contact.phone}
                    </div>
                )}
                {contact.location && (
                    <div
                        className={`font-normal ${enabled ? 'resume-animate-item' : ''}`}
                        style={enabled ? { animationDelay: '0.3s' } : {}}
                    >
                        {contact.location}
                    </div>
                )}
                {contact.linkedin && (
                    <div
                        className={enabled ? 'resume-animate-item' : ''}
                        style={enabled ? { animationDelay: '0.4s' } : {}}
                    >
                        <AnimatedLink
                            href={normalizeUrl(contact.linkedin)}
                            external
                            enabled={enabled}
                            hoverColor={colors.primaryLighter}
                            className="break-words"
                        >
                            {formatUrlForDisplay(contact.linkedin)}
                        </AnimatedLink>
                    </div>
                )}
                {contact.github && (
                    <div
                        className={enabled ? 'resume-animate-item' : ''}
                        style={enabled ? { animationDelay: '0.5s' } : {}}
                    >
                        <AnimatedLink
                            href={normalizeUrl(contact.github)}
                            external
                            enabled={enabled}
                            hoverColor={colors.primaryLighter}
                            className="break-words"
                        >
                            {formatUrlForDisplay(contact.github)}
                        </AnimatedLink>
                    </div>
                )}
                {contact.website && (
                    <div
                        className={enabled ? 'resume-animate-item' : ''}
                        style={enabled ? { animationDelay: '0.6s' } : {}}
                    >
                        <AnimatedLink
                            href={normalizeUrl(contact.website)}
                            external
                            enabled={enabled}
                            hoverColor={colors.primaryLighter}
                            className="break-words"
                        >
                            {formatUrlForDisplay(contact.website)}
                        </AnimatedLink>
                    </div>
                )}
            </div>
        </section>
    );
}
