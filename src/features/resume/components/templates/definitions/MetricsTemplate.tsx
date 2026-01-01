import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  EducationSection,
} from './metrics';

/**
 * Metrics-Focused Resume Template
 *
 * Inspired by data-driven resume best practices
 * Sources:
 * - Tech Interview Handbook
 * - FAANG resume guidelines
 * - Recruiter recommendations for quantifiable achievements
 *
 * Design Characteristics:
 * - Heavy emphasis on numbers, percentages, and metrics
 * - Visual highlighting of quantifiable achievements
 * - Impact-focused bullet points
 * - Clean, professional layout
 * - Numbers and metrics stand out visually
 *
 * Best For: Senior roles, leadership positions, data-driven companies, performance-focused roles
 */
export default function MetricsTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to slate if not specified)
  const colors = getColorScheme('metrics', colorScheme);

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <EducationSection education={content.education} colors={colors} />
    </div>
  );
}


