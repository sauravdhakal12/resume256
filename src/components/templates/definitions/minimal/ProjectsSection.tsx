import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-10">
            <SectionHeading title="Projects" />
            <div className="space-y-6">
                {projects.map((project) => (
                    <div key={project.id}>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                            {project.name}
                            {(project.link || project.github) && (
                                <span className="text-sm font-normal text-slate-500 ml-3">
                                    {project.link && (
                                        <a
                                            href={normalizeUrl(project.link)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-slate-900 transition-colors"
                                        >
                                            [View]
                                        </a>
                                    )}
                                    {project.github && (
                                        <a
                                            href={normalizeUrl(project.github)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-slate-900 ml-2 transition-colors"
                                        >
                                            [Code]
                                        </a>
                                    )}
                                </span>
                            )}
                        </h3>
                        <p className="text-slate-700 text-sm mb-2 leading-relaxed">{project.description}</p>
                        {project.technologies && project.technologies.length > 0 && (
                            <p className="text-slate-500 text-xs">
                                {project.technologies.join(' • ')}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
