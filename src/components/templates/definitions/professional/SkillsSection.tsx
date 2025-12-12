'use client';

import { ResumeContent } from '@/lib/types';
import { useAnimation } from '@/lib/animations/animation-context';
import SectionHeading from './SectionHeading';
import { ProfessionalColors } from './types';

interface SkillsSectionProps {
  skills: ResumeContent['skills'];
  colors: ProfessionalColors;
}

/**
 * Skills section with categorized skill lists
 */
export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
  const { getAnimationProps } = useAnimation();
  const sectionAnim = getAnimationProps('section', { delay: 'skills' });

  const hasSkills = 
    skills.technical?.length || 
    skills.languages?.length || 
    skills.frameworks?.length || 
    skills.tools?.length;

  if (!hasSkills) return null;

  return (
    <section 
      className={`mb-8 ${sectionAnim.className}`}
      style={sectionAnim.style}
    >
      <SectionHeading title="Skills" colors={colors} />
      <div className="space-y-3">
        <SkillCategory label="Technical" skills={skills.technical} />
        <SkillCategory label="Languages" skills={skills.languages} />
        <SkillCategory label="Frameworks" skills={skills.frameworks} />
        <SkillCategory label="Tools" skills={skills.tools} />
      </div>
    </section>
  );
}

interface SkillCategoryProps {
  label: string;
  skills?: string[];
}

function SkillCategory({ label, skills }: SkillCategoryProps) {
  if (!skills || skills.length === 0) return null;

  return (
    <div className="flex">
      <span className="font-bold text-slate-800 min-w-[110px]">{label}:</span>
      <span className="text-slate-700 leading-relaxed">{skills.join(' • ')}</span>
    </div>
  );
}
