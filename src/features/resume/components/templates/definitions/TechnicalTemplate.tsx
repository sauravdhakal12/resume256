import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
} from './technical';

/**
 * Technical Resume Template
 *
 * A terminal-inspired, developer-focused template.
 * mimicking a command-line interface (CLI) or IDE environment.
 *
 * Design Characteristics:
 * - Dark background (slate-950)
 * - Monospace typography (font-mono)
 * - Terminal window chrome (red/yellow/green buttons)
 * - CLI syntax prompts ($, ~/resume.sh, git log, ls -la)
 * - JSON and code block formatting for structured data
 * - Syntax highlighting colors for "code" elements
 *
 * Best For: DevOps Engineers, Backend Developers, SysAdmins, CLI Enthusiasts
 */
export default function TechnicalTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to matrix if not specified)
  const colors = getColorScheme('technical', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-gray-950 text-gray-100 p-10 shadow-2xl font-mono" id="resume-content">

      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <EducationSection education={content.education} colors={colors} />
    </div>
  );
}
