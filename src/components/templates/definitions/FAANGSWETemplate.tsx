import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  SkillsSection,
  EducationSection,
  ProjectsSection,
} from './faang-swe';

/**
 * FAANG SWE Template
 * Clean, minimalist design optimized for big tech software engineering roles
 * Emphasizes accomplishments and technical skills
 */
export default function FAANGSWETemplate({ content }: TemplateProps) {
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


