import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    return (
        <header className="text-center pb-6 mb-8 border-b-2" style={{ borderColor: colors.borderColor }}>
            <h1 className="text-[2.5rem] font-bold text-slate-900 mb-1 tracking-tight leading-tight" style={{ fontFamily: 'serif' }}>
                {contact.name}
            </h1>
            {contact.title && (
                <p className="text-lg text-slate-600 mb-2 font-medium" style={{ fontFamily: 'serif' }}>{contact.title}</p>
            )}

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-700" style={{ fontFamily: 'serif' }}>
                {contact.email && (
                    <a
                        href={`mailto:${contact.email}`}
                        className="transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                        {contact.email}
                    </a>
                )}
                {contact.phone && <span>•</span>}
                {contact.phone && <span>{contact.phone}</span>}
                {contact.location && <span>•</span>}
                {contact.location && <span>{contact.location}</span>}
            </div>

            <div className="flex justify-center gap-x-4 gap-y-2 mt-1 text-sm" style={{ fontFamily: 'serif' }}>
                {contact.linkedin && (
                    <a
                        href={normalizeUrl(contact.linkedin)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                        {formatUrlForDisplay(contact.linkedin)}
                    </a>
                )}
                {contact.github && (
                    <a
                        href={normalizeUrl(contact.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                        {formatUrlForDisplay(contact.github)}
                    </a>
                )}
                {contact.website && (
                    <a
                        href={normalizeUrl(contact.website)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                        {formatUrlForDisplay(contact.website)}
                    </a>
                )}
            </div>
        </header>
    );
}
