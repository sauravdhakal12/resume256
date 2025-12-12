'use client';

import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { useAnimation } from '@/lib/animations/animation-context';
import SectionHeading from './SectionHeading';
import { ProfessionalColors } from './types';

interface ProjectsSectionProps {
  projects: Project[];
  colors: ProfessionalColors;
}

/**
 * Projects section with project entries and links
 */
export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
  const { getAnimationProps } = useAnimation();
  const sectionAnim = getAnimationProps('section', { delay: 'projects' });

  if (!projects || projects.length === 0) return null;

  return (
    <section 
      className={`mb-8 ${sectionAnim.className}`}
      style={sectionAnim.style}
    >
      <SectionHeading title="Projects" colors={colors} />
      <div className="space-y-5">
        {projects.map((project, index) => (
          <ProjectItemWrapper key={project.id} index={index}>
            <ProjectItem project={project} colors={colors} />
          </ProjectItemWrapper>
        ))}
      </div>
    </section>
  );
}

/**
 * Wrapper component for project items with animation
 */
function ProjectItemWrapper({ children, index }: { children: React.ReactNode; index: number }) {
  const { getAnimationProps } = useAnimation();
  const itemAnim = getAnimationProps('item', { index });

  return (
    <div className={itemAnim.className} style={itemAnim.style}>
      {children}
    </div>
  );
}

interface ProjectItemProps {
  project: Project;
  colors: ProfessionalColors;
}

function ProjectItem({ project, colors }: ProjectItemProps) {
  return (
    <div className="relative pl-4 border-l-2 border-slate-200">
      <h3 className="text-lg font-bold text-slate-900 leading-tight">
        {project.name}
        {project.link && (
          <ProjectLink 
            href={normalizeUrl(project.link)} 
            label="View" 
            colors={colors} 
          />
        )}
        {project.github && (
          <ProjectLink 
            href={normalizeUrl(project.github)} 
            label="Code" 
            colors={colors} 
          />
        )}
      </h3>
      <p className="text-slate-700 leading-relaxed mt-2">{project.description}</p>
      {project.technologies && project.technologies.length > 0 && (
        <p className="text-sm text-slate-600 mt-2">
          <span className="font-bold">Technologies:</span> {project.technologies.join(' • ')}
        </p>
      )}
    </div>
  );
}

interface ProjectLinkProps {
  href: string;
  label: string;
  colors: ProfessionalColors;
}

function ProjectLink({ href, label, colors }: ProjectLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm ml-3 font-normal transition-colors"
      style={{ color: colors.accentText }}
      onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
      onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
    >
      [{label}]
    </a>
  );
}
