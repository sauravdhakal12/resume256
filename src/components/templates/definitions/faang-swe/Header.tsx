import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

/**
 * Header with bullet separators between contact items
 */
export default function Header({ contact }: HeaderProps) {
    return (
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">{contact.name}</h1>
            {contact.title && (
                <p className="text-base text-slate-600 mb-2 font-medium">{contact.title}</p>
            )}
            <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600">
                {contact.email && (
                    <a href={`mailto:${contact.email}`} className="hover:text-slate-900">
                        {contact.email}
                    </a>
                )}
                {contact.phone && <span>•</span>}
                {contact.phone && <span>{contact.phone}</span>}
                {contact.location && <span>•</span>}
                {contact.location && <span>{contact.location}</span>}
                {contact.linkedin && (
                    <>
                        <span>•</span>
                        <a
                            href={normalizeUrl(contact.linkedin)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900"
                        >
                            {formatUrlForDisplay(contact.linkedin)}
                        </a>
                    </>
                )}
                {contact.github && (
                    <>
                        <span>•</span>
                        <a
                            href={normalizeUrl(contact.github)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900"
                        >
                            {formatUrlForDisplay(contact.github)}
                        </a>
                    </>
                )}
                {contact.website && (
                    <>
                        <span>•</span>
                        <a
                            href={normalizeUrl(contact.website)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-900"
                        >
                            {formatUrlForDisplay(contact.website)}
                        </a>
                    </>
                )}
            </div>
        </header>
    );
}
