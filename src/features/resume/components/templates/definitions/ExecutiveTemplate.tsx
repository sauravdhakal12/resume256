import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { TemplateProps } from '../types';
import {
  Sidebar,
  SummarySection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
} from './executive';
import { AnimationProvider } from '@/lib/animations/animation-context';

export default function ExecutiveTemplate({ content, colorScheme, animationEnabled = true }: TemplateProps) {
  // Get the color scheme (defaults to amber if not specified)
  const colors = getColorScheme('executive', colorScheme);

  return (
    <AnimationProvider enabled={animationEnabled}>
      <div className="max-w-4xl mx-auto bg-white shadow-2xl" id="resume-content">
        {/* Elegant header with sidebar layout */}
        <div className="flex">
          <Sidebar
            contact={content.contact}
            skills={content.skills}
            colors={colors}
          />

          {/* Main content area */}
          <main className="w-2/3 p-10">
            <SummarySection summary={content.summary} colors={colors} />

            <ExperienceSection experience={content.experience} colors={colors} />

            <ProjectsSection projects={content.projects} colors={colors} />

            <EducationSection education={content.education} colors={colors} />
          </main>
        </div>
      </div>
    </AnimationProvider>
  );
}


