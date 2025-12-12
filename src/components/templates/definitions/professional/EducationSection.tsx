'use client';

import { Education } from '@/lib/types';
import { useAnimation } from '@/lib/animations/animation-context';
import SectionHeading from './SectionHeading';
import { ProfessionalColors } from './types';

interface EducationSectionProps {
  education: Education[];
  colors: ProfessionalColors;
}

/**
 * Education section with degree entries
 */
export default function EducationSection({ education, colors }: EducationSectionProps) {
  const { getAnimationProps } = useAnimation();
  const sectionAnim = getAnimationProps('section', { delay: 'education' });

  if (!education || education.length === 0) return null;

  return (
    <section 
      className={`mb-8 ${sectionAnim.className}`}
      style={sectionAnim.style}
    >
      <SectionHeading title="Education" colors={colors} />
      <div className="space-y-4">
        {education.map((edu, index) => (
          <EducationItemWrapper key={edu.id} index={index}>
            <EducationItem education={edu} />
          </EducationItemWrapper>
        ))}
      </div>
    </section>
  );
}

/**
 * Wrapper component for education items with animation
 */
function EducationItemWrapper({ children, index }: { children: React.ReactNode; index: number }) {
  const { getAnimationProps } = useAnimation();
  const itemAnim = getAnimationProps('item', { index });

  return (
    <div className={itemAnim.className} style={itemAnim.style}>
      {children}
    </div>
  );
}

interface EducationItemProps {
  education: Education;
}

function EducationItem({ education: edu }: EducationItemProps) {
  return (
    <div className="relative pl-4 border-l-2 border-slate-200">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-slate-900 leading-tight">
            {edu.degree}
            {edu.field && ` in ${edu.field}`}
          </h3>
          <p className="text-slate-700 font-normal mt-1">{edu.institution}</p>
        </div>
        <div className="text-right text-sm text-slate-600 ml-4">
          <p className="font-normal whitespace-nowrap">
            {edu.startDate} - {edu.endDate}
          </p>
          {edu.location && <p className="mt-0.5">{edu.location}</p>}
        </div>
      </div>
      {edu.gpa && (
        <p className="text-sm text-slate-600 mt-2 font-normal">GPA: {edu.gpa}</p>
      )}
    </div>
  );
}
