import React from 'react';
import { ImpactProps } from './types';
import { ContactInfo } from '@/lib/types';
import ProfilePhotoDisplay from '@/components/templates/ProfilePhotoDisplay';
import { Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';
import { AnimatedLink } from '@/components/animations';
import { useAnimation } from '@/lib/animations/animation-context';
import { normalizeUrl, formatUrlForDisplay } from '@/lib/utils/format-url';

interface HeaderProps extends ImpactProps {
    contact: ContactInfo;
}

export default function Header({ contact, colors }: HeaderProps) {
    const { enabled } = useAnimation();

    const IconWrapper = ({ children }: { children: React.ReactNode }) => (
        <span
            className="inline-flex p-1.5 rounded-full mr-2"
            style={{
                backgroundColor: colors.primaryLight,
                color: colors.primary
            }}
        >
            {React.cloneElement(children as React.ReactElement<{ size?: number }>, { size: 14 })}
        </span>
    );

    return (
        <header className="flex flex-col md:flex-row gap-8 items-start border-b pb-8" style={{ borderColor: colors.borderColor }}>
            {contact.profilePhoto && (
                <div className="flex-shrink-0">
                    <ProfilePhotoDisplay
                        photo={contact.profilePhoto}
                        name={contact.name}
                        config={{
                            position: 'header-left',
                            shape: 'rounded',
                            maxSize: { width: 140, height: 140 }
                        }}
                        className="border-4"
                        style={{ borderColor: colors.primaryLight }}
                    />
                </div>
            )}

            <div className="flex-grow">
                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-2">
                    {contact.name}
                </h1>
                {contact.title && (
                    <p
                        className="text-2xl font-medium mb-6"
                        style={{ color: colors.primary }}
                    >
                        {contact.title}
                    </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm text-gray-600">
                    {contact.email && (
                        <div className="flex items-center">
                            <IconWrapper><Mail /></IconWrapper>
                            <AnimatedLink
                                href={`mailto:${contact.email}`}
                                enabled={enabled}
                                hoverColor={colors.primary}
                            >
                                {contact.email}
                            </AnimatedLink>
                        </div>
                    )}
                    {contact.phone && (
                        <div className="flex items-center">
                            <IconWrapper><Phone /></IconWrapper>
                            <span>{contact.phone}</span>
                        </div>
                    )}
                    {contact.location && (
                        <div className="flex items-center">
                            <IconWrapper><MapPin /></IconWrapper>
                            <span>{contact.location}</span>
                        </div>
                    )}
                    {contact.website && (
                        <div className="flex items-center">
                            <IconWrapper><Globe /></IconWrapper>
                            <AnimatedLink
                                href={normalizeUrl(contact.website)}
                                external
                                enabled={enabled}
                                hoverColor={colors.primary}
                            >
                                {formatUrlForDisplay(contact.website)}
                            </AnimatedLink>
                        </div>
                    )}
                    {contact.github && (
                        <div className="flex items-center">
                            <IconWrapper><Github /></IconWrapper>
                            <AnimatedLink
                                href={normalizeUrl(contact.github)}
                                external
                                enabled={enabled}
                                hoverColor={colors.primary}
                            >
                                {formatUrlForDisplay(contact.github)}
                            </AnimatedLink>
                        </div>
                    )}
                    {contact.linkedin && (
                        <div className="flex items-center">
                            <IconWrapper><Linkedin /></IconWrapper>
                            <AnimatedLink
                                href={normalizeUrl(contact.linkedin)}
                                external
                                enabled={enabled}
                                hoverColor={colors.primary}
                            >
                                {formatUrlForDisplay(contact.linkedin)}
                            </AnimatedLink>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
