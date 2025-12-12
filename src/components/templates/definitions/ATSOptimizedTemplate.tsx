import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  ProjectsSection,
} from './ats-optimized';

/**
 * ATS-Optimized Resume Template
 * 
 * Based on ATS best practices from multiple sources:
 * - https://www.jobscan.co/blog/resume-tables-columns-ats/
 * - https://www.rezi.ai/posts/ats-optimized-resume
 * - r/resumes ATS recommendations
 * 
 * Design Characteristics:
 * - Single-column format (highest ATS parse rate)
 * - No tables, graphics, or complex formatting
 * - Standard section headers
 * - Simple bullet points
 * - Clean, left-aligned text
 * - Standard fonts and spacing
 * - Maximum compatibility with all ATS systems
 * 
 * Best For: Applications through ATS systems, corporate jobs, maximum compatibility
 */
export default function ATSOptimizedTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-12"
      id="resume-content"
    >
      <Header contact={content.contact} />

      <SummarySection summary={content.summary} />

      <ExperienceSection experience={content.experience} />

      <EducationSection education={content.education} />

      <SkillsSection skills={content.skills} />

      <ProjectsSection projects={content.projects} />
    </div>
  );
}


