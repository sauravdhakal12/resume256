import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

/**
 * Header section with name, title, and contact information
 */
export default function Header({ contact }: HeaderProps) {
    return (
        <header className="mb-8 pb-6 border-b-2 border-slate-300">
            <h1 className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">{contact.name}</h1>
            {contact.title && (
                <p className="text-lg text-slate-600 mb-2 font-medium">{contact.title}</p>
            )}
            <ContactLinks contact={contact} />
        </header>
    );
}

interface ContactLinksProps {
    contact: ResumeContent['contact'];
}

function ContactLinks({ contact }: ContactLinksProps) {
    return (
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
            {contact.email && (
                <a href={`mailto:${contact.email}`} className="hover:text-slate-900">
                    {contact.email}
                </a>
            )}
            {contact.phone && <span>{contact.phone}</span>}
            {contact.location && <span>{contact.location}</span>}
            {contact.linkedin && (
                <a
                    href={normalizeUrl(contact.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-900"
                >
                    {formatUrlForDisplay(contact.linkedin)}
                </a>
            )}
            {contact.github && (
                <a
                    href={normalizeUrl(contact.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-900"
                >
                    {formatUrlForDisplay(contact.github)}
                </a>
            )}
            {contact.website && (
                <a
                    href={normalizeUrl(contact.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-900"
                >
                    {formatUrlForDisplay(contact.website)}
                </a>
            )}
        </div>
    );
}
