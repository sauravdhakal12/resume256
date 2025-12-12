import { Project } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

/**
 * Projects section with inline technologies
 */
export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Projects" />
            <div className="space-y-4 mt-3">
                {projects.map((project) => (
                    <ProjectItem key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}

interface ProjectItemProps {
    project: Project;
}

function ProjectItem({ project }: ProjectItemProps) {
    return (
        <div>
            <div className="flex justify-between items-baseline">
                <div>
                    <span className="font-bold text-black">{project.name}</span>
                    {project.technologies && project.technologies.length > 0 && (
                        <span className="ml-2 text-sm italic text-black">
                            | {project.technologies.join(', ')}
                        </span>
                    )}
                </div>
                <span className="text-sm italic text-black">
                    {/* Projects typically don't have dates in our schema, but we can add if needed */}
                </span>
            </div>
            <ProjectHighlights highlights={project.highlights} />
        </div>
    );
}

interface ProjectHighlightsProps {
    highlights?: string[];
}

function ProjectHighlights({ highlights }: ProjectHighlightsProps) {
    if (!highlights || highlights.length === 0) return null;

    return (
        <ul className="list-none space-y-1 ml-4 mt-1">
            {highlights.map((highlight, idx) => (
                <li key={idx} className="text-sm text-black relative pl-3">
                    <span className="absolute left-0">•</span>
                    {highlight}
                </li>
            ))}
        </ul>
    );
}
