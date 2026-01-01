'use client';

import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { AnimationProvider } from '@/lib/animations/animation-context';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  EducationSection,
  ProjectsSection,
} from './professional';

/**
 * Professional Resume Template
 * 
 * A clean, professional template with a colored accent bar design.
 * Features clear sections with left border indicators.
 */
export default function ProfessionalTemplate({ content, colorScheme, animationEnabled = true }: TemplateProps) {
  const colors = getColorScheme('professional', colorScheme);

  return (
    <AnimationProvider enabled={animationEnabled}>
      <div className="max-w-4xl mx-auto bg-white p-10 shadow-xl" id="resume-content">
        <Header contact={content.contact} colors={colors} />
        
        {content.summary && (
          <SummarySection summary={content.summary} colors={colors} />
        )}
        
        <SkillsSection skills={content.skills} colors={colors} />
        
        <ExperienceSection experience={content.experience} colors={colors} />
        
        <EducationSection education={content.education} colors={colors} />
        
        <ProjectsSection projects={content.projects} colors={colors} />
      </div>
    </AnimationProvider>
  );
}

