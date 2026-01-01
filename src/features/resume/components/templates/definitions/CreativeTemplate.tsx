import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
} from './creative';

/**
 * Creative Resume Template
 *
 * Inspired by vibrant, creative design with personality
 * Sources:
 * - Creative portfolio websites
 * - Modern design trends
 * - Dribbble and Behance designs
 *
 * Design Characteristics:
 * - Vibrant gradient header with decorative elements
 * - Colorful rounded pill skill badges
 * - Timeline-style experience with dots
 * - Creative section headings with varied colors
 * - Enhanced shadows and isolation for depth
 * - Support for achievements and GPA in education
 *
 * Best For: Creative professionals, designers, artists, UX/UI designers, content creators
 */
export default function CreativeTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to vibrant if not specified)
  const colors = getColorScheme('creative', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-xl" id="resume-content" style={{ isolation: 'isolate' }}>
      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <EducationSection education={content.education} colors={colors} />
    </div>
  );
}

