import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

/**
 * Centered header with contact information
 * Uses small-caps, pipe separators between items
 */
export default function Header({ contact }: HeaderProps) {
    return (
        <header className="text-center mb-8 pb-2">
            <h1 className="text-[2rem] font-bold uppercase tracking-wide mb-1 text-black" style={{ fontVariant: 'small-caps' }}>
                {contact.name}
            </h1>
            {contact.title && (
                <p className="text-base text-black mb-2">{contact.title}</p>
            )}
            <div className="flex flex-wrap justify-center gap-2 text-sm text-black">
                {contact.phone && <span>{contact.phone}</span>}
                {contact.phone && contact.email && <span>|</span>}
                {contact.email && (
                    <a href={`mailto:${contact.email}`} className="underline text-black">
                        {contact.email}
                    </a>
                )}
                {contact.email && contact.linkedin && <span>|</span>}
                {contact.linkedin && (
                    <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="underline text-black">
                        {formatUrlForDisplay(contact.linkedin)}
                    </a>
                )}
                {contact.linkedin && contact.github && <span>|</span>}
                {contact.github && (
                    <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="underline text-black">
                        {formatUrlForDisplay(contact.github)}
                    </a>
                )}
            </div>
        </header>
    );
}
