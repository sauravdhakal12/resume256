import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    return (
        <header className="mb-6 pb-4 border-b-2" style={{ borderColor: colors.borderColor }}>
            <h1 className="text-[2.25rem] font-bold mb-1 tracking-tight" style={{ color: colors.sectionHeaderText }}>
                {contact.name}
            </h1>
            {contact.title && (
                <p className="text-base text-slate-600 mb-2 font-medium">{contact.title}</p>
            )}
            <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                {contact.email && (
                    <a
                        href={`mailto:${contact.email}`}
                        className="transition-colors"
                        style={{ color: 'inherit' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                    >
                        {contact.email}
                    </a>
                )}
                {contact.email && contact.phone && <span className="text-slate-400">•</span>}
                {contact.phone && <span>{contact.phone}</span>}
                {contact.phone && contact.location && <span className="text-slate-400">•</span>}
                {contact.location && <span>{contact.location}</span>}
                {contact.location && contact.linkedin && <span className="text-slate-400">•</span>}
                {contact.linkedin && (
                    <a
                        href={normalizeUrl(contact.linkedin)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: 'inherit' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                    >
                        {formatUrlForDisplay(contact.linkedin)}
                    </a>
                )}
                {contact.linkedin && contact.github && <span className="text-slate-400">•</span>}
                {contact.github && (
                    <a
                        href={normalizeUrl(contact.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: 'inherit' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                    >
                        {formatUrlForDisplay(contact.github)}
                    </a>
                )}
            </div>
        </header>
    );
}
