import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from './academic';

export default function AcademicTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to navy if not specified)
  const colors = getColorScheme('academic', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 shadow-2xl" id="resume-content">
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} />

      <EducationSection education={content.education} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />
    </div>
  );
}


