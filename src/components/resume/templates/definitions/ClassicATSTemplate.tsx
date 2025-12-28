import { TemplateProps } from '../types';
import {
  Header,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from './classic-ats';

/**
 * Classic ATS Template
 *
 * Design Characteristics:
 * - Single-column layout for maximum ATS compatibility
 * - Clean, minimal design with clear hierarchy
 * - Centered header with contact info in one line
 * - Section headers with underline rule
 * - Right-aligned dates for easy scanning
 * - Professional, conservative design
 *
 * Best For: Software engineers, technical roles, ATS-heavy application processes
 */
export default function ClassicATSTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-12"
      id="resume-content"
    >
      <Header contact={content.contact} />

      <EducationSection education={content.education} />

      <ExperienceSection experience={content.experience} />

      <ProjectsSection projects={content.projects} />

      <SkillsSection skills={content.skills} />
    </div>
  );
}


