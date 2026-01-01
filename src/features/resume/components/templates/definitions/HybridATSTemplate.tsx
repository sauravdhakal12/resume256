import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  ProjectsSection,
} from './hybrid-ats';

/**
 * Hybrid ATS Template
 *
 * Balances ATS compatibility with visual appeal
 * Based on best practices from:
 * - ATS optimization guidelines
 * - Modern resume design principles
 * - Recruiter feedback
 *
 * Design Characteristics:
 * - Single-column layout for ATS compatibility
 * - Subtle visual enhancements (borders, spacing, typography)
 * - Professional color accents (navy blue)
 * - Clean hierarchy and readability
 * - Standard section headers for ATS parsing
 * - Visually appealing for human reviewers
 *
 * Best For: Hybrid application processes, modern companies with ATS, balanced approach
 */
export default function HybridATSTemplate({ content, colorScheme }: TemplateProps) {
  const colors = getColorScheme('hybridats', colorScheme);

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <EducationSection education={content.education} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />
    </div>
  );
}


