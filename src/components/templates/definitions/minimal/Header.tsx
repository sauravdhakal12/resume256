import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

export default function Header({ contact }: HeaderProps) {
    return (
        <header className="mb-10 text-center">
            <h1 className="text-[3.25rem] font-normal text-slate-900 mb-2 tracking-tight leading-none">
                {contact.name}
            </h1>
            {contact.title && (
                <p className="text-lg text-slate-600 mb-4 font-medium">{contact.title}</p>
            )}
            <div className="flex justify-center flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
                {contact.email && <span className="font-normal">{contact.email}</span>}
                {contact.phone && <span className="text-slate-400">•</span>}
                {contact.phone && <span className="font-normal">{contact.phone}</span>}
                {contact.location && <span className="text-slate-400">•</span>}
                {contact.location && <span className="font-normal">{contact.location}</span>}
            </div>
            {(contact.linkedin || contact.github || contact.website) && (
                <div className="flex justify-center flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 mt-1">
                    {contact.linkedin && (
                        <a
                            href={normalizeUrl(contact.linkedin)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900 transition-colors font-normal"
                        >
                            {formatUrlForDisplay(contact.linkedin)}
                        </a>
                    )}
                    {contact.github && (
                        <a
                            href={normalizeUrl(contact.github)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900 transition-colors font-normal"
                        >
                            {formatUrlForDisplay(contact.github)}
                        </a>
                    )}
                    {contact.website && (
                        <a
                            href={normalizeUrl(contact.website)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900 transition-colors font-normal"
                        >
                            {formatUrlForDisplay(contact.website)}
                        </a>
                    )}
                </div>
            )}
        </header>
    );
}
