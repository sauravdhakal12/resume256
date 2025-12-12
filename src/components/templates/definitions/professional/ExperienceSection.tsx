'use client';

import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { useAnimation } from '@/lib/animations/animation-context';
import SectionHeading from './SectionHeading';
import { ProfessionalColors } from './types';

interface ExperienceSectionProps {
  experience: Experience[];
  colors: ProfessionalColors;
}

/**
 * Work experience section with detailed job entries
 */
export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
  const { getAnimationProps } = useAnimation();
  const sectionAnim = getAnimationProps('section', { delay: 'experience' });

  if (!experience || experience.length === 0) return null;

  return (
    <section 
      className={`mb-8 ${sectionAnim.className}`}
      style={sectionAnim.style}
    >
      <SectionHeading title="Work Experience" colors={colors} />
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <ExperienceItemWrapper key={exp.id} index={index}>
            <ExperienceItem experience={exp} colors={colors} />
          </ExperienceItemWrapper>
        ))}
      </div>
    </section>
  );
}

/**
 * Wrapper component for experience items with animation
 */
function ExperienceItemWrapper({ children, index }: { children: React.ReactNode; index: number }) {
  const { getAnimationProps } = useAnimation();
  const itemAnim = getAnimationProps('item', { index });

  return (
    <div className={itemAnim.className} style={itemAnim.style}>
      {children}
    </div>
  );
}

interface ExperienceItemProps {
  experience: Experience;
  colors: ProfessionalColors;
}

function ExperienceItem({ experience: exp, colors }: ExperienceItemProps) {
  return (
    <div className="relative pl-4 border-l-2 border-slate-200">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-bold text-slate-900 leading-tight">
            {exp.position}
          </h3>
          <p className="font-bold mt-1" style={{ color: colors.accentText }}>
            {renderTextWithLinks(exp.company, 'font-bold')}
          </p>
        </div>
        <div className="text-right text-sm text-slate-600 ml-4">
          <p className="font-normal whitespace-nowrap">
            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
          </p>
          {exp.location && <p className="mt-0.5">{exp.location}</p>}
        </div>
      </div>
      
      <ExperienceDescription description={exp.description} colors={colors} />
      <ExperienceTechnologies technologies={exp.technologies} />
      <ExperienceMetadata experience={exp} colors={colors} />
    </div>
  );
}

interface ExperienceDescriptionProps {
  description?: string[];
  colors: ProfessionalColors;
}

function ExperienceDescription({ description, colors }: ExperienceDescriptionProps) {
  if (!description || description.length === 0) return null;

  return (
    <ul className="space-y-1.5 text-slate-700 leading-relaxed mt-3">
      {description.map((item, idx) => (
        item && (
          <li key={idx} className="flex items-start leading-relaxed">
            <span 
              className="mr-2 flex-shrink-0 leading-relaxed" 
              style={{ color: colors.bulletColor }}
            >
              •
            </span>
            <span className="flex-1">{renderTextWithLinks(item)}</span>
          </li>
        )
      ))}
    </ul>
  );
}

interface ExperienceTechnologiesProps {
  technologies?: string[];
}

function ExperienceTechnologies({ technologies }: ExperienceTechnologiesProps) {
  if (!technologies || technologies.length === 0) return null;

  return (
    <p className="text-sm text-slate-600 mt-3">
      <span className="font-bold">Technologies:</span> {technologies.join(' • ')}
    </p>
  );
}

interface ExperienceMetadataProps {
  experience: Experience;
  colors: ProfessionalColors;
}

function ExperienceMetadata({ experience: exp, colors }: ExperienceMetadataProps) {
  const hasMetadata = exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl;
  if (!hasMetadata) return null;

  return (
    <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
      {exp.teamSize && (
        <span><span className="font-bold">Team:</span> {exp.teamSize}</span>
      )}
      {exp.appSize && (
        <span><span className="font-bold">Scale:</span> {exp.appSize}</span>
      )}
      {exp.companyUrl && (
        <span>
          <span className="font-bold">Contract:</span>{' '}
          <a 
            href={normalizeUrl(exp.companyUrl)} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: colors.primary }}
            className="hover:underline"
          >
            {exp.companyUrl}
          </a>
        </span>
      )}
      {exp.projectUrl && (
        <span>
          <span className="font-bold">Project:</span>{' '}
          <a 
            href={normalizeUrl(exp.projectUrl)} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: colors.primary }}
            className="hover:underline"
          >
            {exp.projectUrl}
          </a>
        </span>
      )}
    </div>
  );
}
