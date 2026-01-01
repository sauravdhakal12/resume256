import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Header,
  Sidebar,
  ExperienceSection,
  ProjectsSection,
} from './sidebar-pro';

/**
 * Sidebar Pro Template
 *
 * Design Characteristics:
 * - Two-column asymmetric layout
 * - Minimalist design with clean typography
 * - Left sidebar for skills and education
 * - Main column for experience and projects
 * - Modern professional styling
 *
 * Best For: Experienced professionals, creative tech roles, visually appealing resumes
 */
export default function SidebarProTemplate({ content, colorScheme }: TemplateProps) {
  const colors = getColorScheme('sidebarpro', colorScheme);

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-0"
      id="resume-content"
    >
      <Header contact={content.contact} colors={colors} />

      {/* Two-column layout */}
      <div className="flex">
        <Sidebar
          education={content.education}
          skills={content.skills}
          summary={content.summary}
          colors={colors}
        />

        {/* Main Content - 65% */}
        <main className="w-[65%] p-6">
          <ExperienceSection experience={content.experience} colors={colors} />
          <ProjectsSection projects={content.projects} colors={colors} />
        </main>
      </div>
    </div>
  );
}

