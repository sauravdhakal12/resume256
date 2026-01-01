'use client';

import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { AnimatedPhoto, AnimatedLink } from '@/components/ui/animations';
import { getTemplatePhotoConfig } from '@/features/resume/utils/template-metadata';
import { useAnimation } from '@/lib/animations/animation-context';
import { ProfessionalColors } from './types';

interface HeaderProps {
  contact: ResumeContent['contact'];
  colors: ProfessionalColors;
}

/**
 * Header section with profile photo, name, title, and contact links
 */
export default function Header({ contact, colors }: HeaderProps) {
  const photoConfig = getTemplatePhotoConfig('professional');
  const { enabled, getAnimationProps } = useAnimation();
  
  const headerAnim = getAnimationProps('header');
  const borderAnim = getAnimationProps('border');

  return (
    <header 
      className={`pb-5 mb-8 ${headerAnim.className}`}
      style={headerAnim.style}
    >
        <div className="flex items-start gap-6">
          {/* Profile Photo with animated border */}
          <AnimatedPhoto
            photo={contact.profilePhoto}
            name={contact.name}
            config={photoConfig}
            enabled={enabled}
            colors={{
              primary: colors.primary,
              primaryLight: colors.primaryLight,
              primaryLighter: colors.primaryLighter,
            }}
          />
          <div className="flex-1">
            <h1 className="text-[2.75rem] font-bold text-gray-900 mb-1 tracking-tight leading-tight">
              {contact.name}
            </h1>
            {contact.title && (
              <p className="text-lg text-gray-600 mb-3 font-medium">{contact.title}</p>
            )}
            <ContactLinks contact={contact} colors={colors} />
          </div>
        </div>
        <div 
          className={`mt-5 h-[3px] ${borderAnim.className}`}
          style={{ backgroundColor: colors.borderColor, ...borderAnim.style }}
        />
      </header>
  );
}

interface ContactLinksProps {
  contact: ResumeContent['contact'];
  colors: ProfessionalColors;
}

function ContactLinks({ contact, colors }: ContactLinksProps) {
  const { enabled } = useAnimation();
  
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
      {contact.email && (
        <AnimatedLink
          href={`mailto:${contact.email}`}
          enabled={enabled}
          hoverColor={colors.accentTextHover}
        >
          {contact.email}
        </AnimatedLink>
      )}
      {contact.phone && <span className="font-normal">{contact.phone}</span>}
      {contact.location && <span className="font-normal">{contact.location}</span>}
      {contact.linkedin && (
        <ContactLink
          href={normalizeUrl(contact.linkedin)}
          display={formatUrlForDisplay(contact.linkedin)}
          colors={colors}
          enabled={enabled}
        />
      )}
      {contact.github && (
        <ContactLink
          href={normalizeUrl(contact.github)}
          display={formatUrlForDisplay(contact.github)}
          colors={colors}
          enabled={enabled}
        />
      )}
      {contact.website && (
        <ContactLink
          href={normalizeUrl(contact.website)}
          display={formatUrlForDisplay(contact.website)}
          colors={colors}
          enabled={enabled}
        />
      )}
    </div>
  );
}

interface ContactLinkProps {
  href: string;
  display: string;
  colors: ProfessionalColors;
  enabled: boolean;
}

function ContactLink({ href, display, colors, enabled }: ContactLinkProps) {
  return (
    <AnimatedLink
      href={href}
      external
      enabled={enabled}
      hoverColor={colors.accentTextHover}
    >
      {display}
    </AnimatedLink>
  );
}
