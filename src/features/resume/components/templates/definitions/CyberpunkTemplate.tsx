import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
} from './cyberpunk';

/**
 * Cyberpunk Resume Template
 *
 * A futuristic, high-contrast, neon-styled template for developers and tech enthusiasts.
 * Inspired by Cyberpunk 2077 and synthwave aesthetics.
 *
 * Design Characteristics:
 * - Dark background (slate-950) with neon accents
 * - Monospace typography (font-mono)
 * - "Glitch" effects and CRT lines
 * - Terminal-like syntax additions (e.g., // comments, [], > bullets)
 * - High contrast colors (Neon Pink, Cyan, Electric Green)
 * - CSS Isolation for strict style containment
 *
 * Best For: Software Engineers, DevOps, Security Researchers, Game Developers
 */
export default function CyberpunkTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to neon-pink if not specified)
  const colors = getColorScheme('cyberpunk', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-gray-950 text-info/10 p-10 shadow-2xl border-2" id="resume-content"
      style={{
        isolation: 'isolate',
        borderColor: `${colors.primary}4D` // 30% opacity
      }}>

      <Header contact={content.contact} colors={colors} />

      <SummarySection summary={content.summary} colors={colors} />

      <SkillsSection skills={content.skills} colors={colors} />

      <ExperienceSection experience={content.experience} colors={colors} />

      <ProjectsSection projects={content.projects} colors={colors} />

      <EducationSection education={content.education} colors={colors} />
    </div>
  );
}
