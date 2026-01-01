import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
} from './consulting';

export default function ConsultingTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to charcoal if not specified)
  const colors = getColorScheme('consulting', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-white p-11 shadow-2xl" id="resume-content">
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <EducationSection education={content.education} colors={colors} />
    </div>
  );
}


