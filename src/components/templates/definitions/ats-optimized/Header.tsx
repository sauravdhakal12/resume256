import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

export default function Header({ contact }: HeaderProps) {
    return (
        <header className="mb-6">
            <h1 className="text-[2rem] font-bold text-black mb-1">
                {contact.name}
            </h1>
            {contact.title && (
                <div className="text-base text-black mb-2">
                    <span className="font-bold">Title: </span>
                    <span>{contact.title}</span>
                </div>
            )}
            <div className="text-sm text-black space-y-1">
                {contact.email && (
                    <div>
                        <span className="font-bold">Email: </span>
                        <a href={`mailto:${contact.email}`} className="underline">
                            {contact.email}
                        </a>
                    </div>
                )}
                {contact.phone && (
                    <div>
                        <span className="font-bold">Phone: </span>
                        <span>{contact.phone}</span>
                    </div>
                )}
                {contact.location && (
                    <div>
                        <span className="font-bold">Location: </span>
                        <span>{contact.location}</span>
                    </div>
                )}
                {contact.linkedin && (
                    <div>
                        <span className="font-bold">LinkedIn: </span>
                        <a href={normalizeUrl(contact.linkedin)} target="_blank" rel="noopener noreferrer" className="underline">
                            {formatUrlForDisplay(contact.linkedin)}
                        </a>
                    </div>
                )}
                {contact.github && (
                    <div>
                        <span className="font-bold">GitHub: </span>
                        <a href={normalizeUrl(contact.github)} target="_blank" rel="noopener noreferrer" className="underline">
                            {formatUrlForDisplay(contact.github)}
                        </a>
                    </div>
                )}
            </div>
        </header>
    );
}
