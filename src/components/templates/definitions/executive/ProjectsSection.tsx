import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import MainHeading from './MainHeading';
import { ExecutiveColors } from './types';

interface ProjectsSectionProps {
    projects: Project[];
    colors: ExecutiveColors;
}

/**
 * Key projects section with highlights and links
 */
export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-9">
            <MainHeading title="Key Projects" colors={colors} />
            <div className="space-y-6">
                {projects.map((project) => (
                    <ProjectItem key={project.id} project={project} colors={colors} />
                ))}
            </div>
        </section>
    );
}

interface ProjectItemProps {
    project: Project;
    colors: ExecutiveColors;
}

function ProjectItem({ project, colors }: ProjectItemProps) {
    return (
        <div>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">{project.name}</h3>
            <p className="text-slate-700 text-sm mb-3 mt-1 leading-relaxed">{project.description}</p>
            <ProjectHighlights highlights={project.highlights} colors={colors} />
            <ProjectTechnologies technologies={project.technologies} />
            <ProjectLinks link={project.link} github={project.github} colors={colors} />
        </div>
    );
}

interface ProjectHighlightsProps {
    highlights?: string[];
    colors: ExecutiveColors;
}

function ProjectHighlights({ highlights, colors }: ProjectHighlightsProps) {
    if (!highlights || highlights.length === 0) return null;

    return (
        <ul className="space-y-2 text-sm text-slate-700 mb-3 leading-relaxed">
            {highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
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
        <div className="mb-3 flex flex-wrap gap-2">
            {technologies.map((tech, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 rounded-md text-xs font-bold border border-slate-200">
                    {tech}
                </span>
            ))}
        </div>
    );
}

interface ProjectLinksProps {
    link?: string;
    github?: string;
    colors: ExecutiveColors;
}

function ProjectLinks({ link, github, colors }: ProjectLinksProps) {
    if (!link && !github) return null;

    return (
        <div className="flex gap-4 text-sm">
            {link && (
                <a
                    href={normalizeUrl(link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold transition-colors"
                    style={{ color: colors.accentText }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                >
                    View Project →
                </a>
            )}
            {github && (
                <a
                    href={normalizeUrl(github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold transition-colors"
                    style={{ color: colors.accentText }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                >
                    Source Code →
                </a>
            )}
        </div>
    );
}
