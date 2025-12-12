import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

export default function Header({ contact }: HeaderProps) {
    return (
        <header className="border-b-[3px] border-slate-900 pb-4 mb-5">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-[2rem] font-bold text-slate-900 tracking-tight leading-tight">{contact.name}</h1>
                    {contact.title && (
                        <p className="text-sm text-slate-600 mt-1 font-medium">{contact.title}</p>
                    )}
                </div>
                <div className="text-right text-xs text-slate-600 space-y-1 leading-relaxed">
                    {contact.email && (
                        <div>
                            <a href={`mailto:${contact.email}`} className="hover:text-slate-900 transition-colors font-normal">
                                {contact.email}
                            </a>
                        </div>
                    )}
                    {contact.phone && <div className="font-normal">{contact.phone}</div>}
                    {contact.location && <div className="font-normal">{contact.location}</div>}
                    <div className="flex gap-2.5 justify-end mt-1.5">
                        {contact.linkedin && (
                            <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                                {formatUrlForDisplay(contact.linkedin)}
                            </a>
                        )}
                        {contact.github && (
                            <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                                {formatUrlForDisplay(contact.github)}
                            </a>
                        )}
                        {contact.website && (
                            <a href={normalizeUrl(contact.website)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                                {formatUrlForDisplay(contact.website)}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
