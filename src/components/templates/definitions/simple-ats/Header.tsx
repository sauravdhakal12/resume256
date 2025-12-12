import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface HeaderProps {
    contact: ResumeContent['contact'];
}

export default function Header({ contact }: HeaderProps) {
    return (
        <header className="mb-6">
            <h1 className="text-[1.75rem] font-bold text-black mb-1">
                {contact.name}
            </h1>
            {contact.title && (
                <div className="text-sm text-black mb-2">{contact.title}</div>
            )}
            <div className="text-sm text-black space-y-0.5">
                {contact.email && <div>{contact.email}</div>}
                {contact.phone && <div>{contact.phone}</div>}
                {contact.location && <div>{contact.location}</div>}
                {contact.linkedin && <div>{formatUrlForDisplay(contact.linkedin)}</div>}
                {contact.github && <div>{formatUrlForDisplay(contact.github)}</div>}
                {contact.website && <div>{formatUrlForDisplay(contact.website)}</div>}
            </div>
        </header>
    );
}
