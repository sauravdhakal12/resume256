import React, { useState } from 'react';
import { ImpactProps } from './types';
import { ContactInfo } from '@/lib/types';
import ProfilePhotoDisplay from '@/features/resume/components/templates/ProfilePhotoDisplay';
import { Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';
import { AnimatedLink, AnimatedPhoto } from '@/components/ui/animations';
import { useAnimation } from '@/lib/animations/animation-context';
import { normalizeUrl, formatUrlForDisplay } from '@/lib/utils/format-url';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';
import VideoPlayButton from '@/features/resume/components/templates/components/VideoPlayButton';
import VideoModal from '@/components/ui/overlays/VideoModal';

interface HeaderProps extends ImpactProps {
    contact: ContactInfo;
}

export default function Header({ contact, colors }: HeaderProps) {
    const { enabled, getAnimationProps } = useAnimation();
    const headerAnimProps = getAnimationProps('header');
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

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
        <header
            className={`flex flex-col md:flex-row gap-8 items-start border-b pb-8 ${headerAnimProps.className}`}
            style={{ borderColor: colors.borderColor, ...headerAnimProps.style }}
        >
            {contact.profilePhoto && (
                <div className="flex-shrink-0">
                    <AnimatedPhoto
                        photo={contact.profilePhoto}
                        name={contact.name}
                        config={getTemplatePhotoConfig('impact')}
                        enabled={enabled}
                        colors={{
                            primary: colors.primary,
                            primaryLight: colors.primaryLight,
                            primaryLighter: colors.primaryLighter || colors.primaryLight,
                        }}
                    />
                </div>
            )}

            {/* Video Play Button - Shows when profilePhoto is not present but video is */}
            {!contact.profilePhoto && contact.videoUrl && (
                <div className="flex-shrink-0">
                    <VideoPlayButton
                        onClick={() => setIsVideoModalOpen(true)}
                        colors={{
                            primary: colors.primary,
                            primaryLight: colors.primaryLight,
                        }}
                        size="lg"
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
                    {/* Video Introduction Button - Shows in contact grid when profile photo is present */}
                    {contact.profilePhoto && contact.videoUrl && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.05s' } : {}}
                        >
                            <div className="flex items-center gap-2">
                                <VideoPlayButton
                                    onClick={() => setIsVideoModalOpen(true)}
                                    colors={{
                                        primary: colors.primary,
                                        primaryLight: colors.primaryLight,
                                    }}
                                    size="sm"
                                />
                                <span className="text-xs text-gray-500">Video Introduction</span>
                            </div>
                        </div>
                    )}
                    {contact.email && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.1s' } : {}}
                        >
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
                        </div>
                    )}
                    {contact.phone && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.2s' } : {}}
                        >
                            <div className="flex items-center">
                                <IconWrapper><Phone /></IconWrapper>
                                <span>{contact.phone}</span>
                            </div>
                        </div>
                    )}
                    {contact.location && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.3s' } : {}}
                        >
                            <div className="flex items-center">
                                <IconWrapper><MapPin /></IconWrapper>
                                <span>{contact.location}</span>
                            </div>
                        </div>
                    )}
                    {contact.website && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.4s' } : {}}
                        >
                            <div className="flex items-center">
                                <IconWrapper><Globe /></IconWrapper>
                                <AnimatedLink
                                    href={normalizeUrl(contact.website)}
                                    external
                                    enabled={enabled}
                                    hoverColor={colors.primary}
                                    className="break-words"
                                >
                                    {formatUrlForDisplay(contact.website)}
                                </AnimatedLink>
                            </div>
                        </div>
                    )}
                    {contact.github && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.5s' } : {}}
                        >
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
                        </div>
                    )}
                    {contact.linkedin && (
                        <div
                            className={enabled ? 'resume-animate-item' : 'flex items-center'}
                            style={enabled ? { animationDelay: '0.6s' } : {}}
                        >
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
                        </div>
                    )}
                </div>
            </div>

            {/* Video Modal */}
            {contact.videoUrl && (
                <VideoModal
                    videoUrl={contact.videoUrl}
                    isOpen={isVideoModalOpen}
                    onClose={() => setIsVideoModalOpen(false)}
                />
            )}
        </header>
    );
}
