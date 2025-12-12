import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import SidebarHeading from './SidebarHeading';
import { ExecutiveColors } from './types';

interface ContactSectionProps {
    contact: ResumeContent['contact'];
    colors: ExecutiveColors;
}

/**
 * Contact section for sidebar with hover effects
 */
export default function ContactSection({ contact, colors }: ContactSectionProps) {
    return (
        <section className="mb-10">
            <SidebarHeading title="Contact" colors={colors} />
            <div className="space-y-3 text-sm leading-relaxed">
                {contact.email && (
                    <div>
                        <a
                            href={`mailto:${contact.email}`}
                            className="transition-colors break-words font-normal"
                            style={{ color: 'inherit' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
                            {contact.email}
                        </a>
                    </div>
                )}
                {contact.phone && <div className="font-normal">{contact.phone}</div>}
                {contact.location && <div className="font-normal">{contact.location}</div>}
                {contact.linkedin && (
                    <div>
                        <a
                            href={normalizeUrl(contact.linkedin)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors font-normal"
                            style={{ color: 'inherit' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
                            {formatUrlForDisplay(contact.linkedin)}
                        </a>
                    </div>
                )}
                {contact.github && (
                    <div>
                        <a
                            href={normalizeUrl(contact.github)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors font-normal"
                            style={{ color: 'inherit' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
                            {formatUrlForDisplay(contact.github)}
                        </a>
                    </div>
                )}
                {contact.website && (
                    <div>
                        <a
                            href={normalizeUrl(contact.website)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors font-normal"
                            style={{ color: 'inherit' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
                            {formatUrlForDisplay(contact.website)}
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
