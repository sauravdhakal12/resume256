import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  ProjectsSection,
} from './simple-ats';

/**
 * Simple ATS Resume Template
 * 
 * Ultra-simple format for maximum ATS compatibility
 * Based on ATS parsing research and recommendations
 * 
 * Design Characteristics:
 * - Absolute minimal formatting
 * - Single-column, left-aligned text
 * - No borders, no graphics, no colors
 * - Standard bullet points (disc style)
 * - Plain text emphasis
 * - Maximum parsability by all ATS systems
 * - Highest success rate with automated screening
 * 
 * Best For: Conservative industries, government jobs, maximum ATS compatibility needed
 */
export default function SimpleATSTemplate({ content }: TemplateProps) {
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


