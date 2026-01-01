import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  EducationSection,
  ProjectsSection,
} from './modern';

/**
 * Modern Resume Template
 *
 * Inspired by modern, clean design principles with vibrant accents
 * Sources:
 * - Contemporary web design trends
 * - Material Design principles
 * - Modern portfolio websites
 *
 * Design Characteristics:
 * - Gradient header with bold typography
 * - Card-based sections with shadows and depth
 * - Clean white background with vibrant accent colors
 * - Rounded corners and smooth transitions
 * - Grid-based project layout
 * - Professional photo support
 *
 * Best For: Creative professionals, designers, developers, product managers, modern companies
 */
export default function ModernTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to ocean if not specified)
  const colors = getColorScheme('modern', colorScheme);

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10 shadow-xl"
      id="resume-content"
    >
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <EducationSection education={content.education} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />
    </div>
  );
}
