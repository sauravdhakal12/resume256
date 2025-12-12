import { Project } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

/**
 * Projects section
 */
export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Projects" />
            <div className="space-y-4">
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
            <h3 className="font-bold text-slate-900">{project.name}</h3>
            <p className="text-sm text-slate-700 mb-2">{project.description}</p>
            {project.technologies.length > 0 && (
                <p className="text-sm text-slate-600">
                    <span className="font-bold">Technologies:</span> {project.technologies.join(', ')}
                </p>
            )}
        </div>
    );
}
