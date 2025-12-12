import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
    colors: any;
}

export default function Header({ contact, colors }: HeaderProps) {
    return (
        <header className="bg-slate-900 border-2 rounded-xl p-7 mb-8"
            style={{
                borderColor: colors.headerGradientStart || colors.primary,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <div className="flex items-center gap-2.5 mb-5">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500"></div>
                <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: colors.headerGradientStart || colors.primary }}></div>
                <span className="ml-2 text-xs text-slate-500 font-bold">~/resume.sh</span>
            </div>
            <div className="space-y-3">
                <div className="font-bold" style={{ color: colors.primaryLight }}>
                    <span className="text-slate-500">$</span> whoami
                </div>
                <h1 className="text-[2rem] font-bold text-white ml-4 tracking-tight">{contact.name}</h1>
                {contact.title && (
                    <div className="text-sm ml-4" style={{ color: colors.accent1 }}>
                        <span className="font-bold" style={{ color: colors.primaryLight }}>title:</span> {contact.title}
                    </div>
                )}
                <div className="text-sm text-slate-300 ml-4 space-y-2 leading-relaxed">
                    {contact.email && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>email:</span>{' '}
                            <a href={`mailto:${contact.email}`} className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                                {contact.email}
                            </a>
                        </div>
                    )}
                    {contact.phone && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>phone:</span> {contact.phone}
                        </div>
                    )}
                    {contact.location && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>location:</span> {contact.location}
                        </div>
                    )}
                    {contact.github && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>github:</span>{' '}
                            <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        </div>
                    )}
                    {contact.linkedin && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>linkedin:</span>{' '}
                            <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        </div>
                    )}
                    {contact.website && (
                        <div>
                            <span className="font-bold" style={{ color: colors.primaryLight }}>website:</span>{' '}
                            <a href={normalizeUrl(contact.website)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                                {formatUrlForDisplay(contact.website)}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
