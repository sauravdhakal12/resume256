import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { SidebarProColors } from './types';

interface ProjectsSectionProps {
    projects?: Project[];
    colors: SidebarProColors;
}

/**
 * Projects section for main content area
 */
export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <h2
                className="text-sm font-bold uppercase tracking-wider mb-4 pb-1 border-b"
                style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}
            >
                Projects
            </h2>
            <div className="space-y-4">
                {projects.map((project) => (
                    <ProjectItem key={project.id} project={project} colors={colors} />
                ))}
            </div>
        </section>
    );
}

interface ProjectItemProps {
    project: Project;
    colors: SidebarProColors;
}

function ProjectItem({ project, colors }: ProjectItemProps) {
    return (
        <div>
            <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-slate-900">{project.name}</h3>
                {(project.link || project.github) && (
                    <ProjectLinks link={project.link} github={project.github} colors={colors} />
                )}
            </div>
            <p className="text-sm text-slate-700 mb-2">{project.description}</p>
            <ProjectHighlights highlights={project.highlights} colors={colors} />
            <ProjectTechnologies technologies={project.technologies} />
        </div>
    );
}

interface ProjectLinksProps {
    link?: string;
    github?: string;
    colors: SidebarProColors;
}

function ProjectLinks({ link, github, colors }: ProjectLinksProps) {
    return (
        <div className="text-xs flex gap-2">
            {link && (
                <a
                    href={normalizeUrl(link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: colors.accentText }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                >
                    Demo
                </a>
            )}
            {github && (
                <a
                    href={normalizeUrl(github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: colors.accentText }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                >
                    Code
                </a>
            )}
        </div>
    );
}

interface ProjectHighlightsProps {
    highlights?: string[];
    colors: SidebarProColors;
}

function ProjectHighlights({ highlights, colors }: ProjectHighlightsProps) {
    if (!highlights || highlights.length === 0) return null;

    return (
        <ul className="list-none space-y-1">
            {highlights.map((highlight, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                    <span className="flex-1">{highlight}</span>
                </li>
            ))}
        </ul>
    );
}

interface ProjectTechnologiesProps {
    technologies?: string[];
}

function ProjectTechnologies({ technologies }: ProjectTechnologiesProps) {
    if (!technologies || technologies.length === 0) return null;

    return (
        <div className="mt-2 text-xs text-slate-500">
            <span className="font-bold">Tech:</span> {technologies.join(', ')}
        </div>
    );
}
