import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  SkillsSection,
  EducationSection,
  ProjectsSection,
} from './leadership-focused';

/**
 * Leadership Focused Template
 * Optimized for leadership roles and behavioral interviews
 * Emphasizes metrics, impact, and STAR format
 */
export default function LeadershipFocusedTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 shadow-xl" id="resume-content">
      <Header contact={content.contact} />

      <SummarySection summary={content.summary} />

      <ExperienceSection experience={content.experience} />

      <SkillsSection skills={content.skills} />

      <EducationSection education={content.education} />

      <ProjectsSection projects={content.projects} />
    </div>
  );
}


