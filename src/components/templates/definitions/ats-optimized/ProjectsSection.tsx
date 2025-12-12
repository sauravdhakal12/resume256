import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Projects" />
            <div className="space-y-4">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="font-bold text-black">{project.name}</div>
                        {project.description && (
                            <p className="text-sm text-black mt-1">{project.description}</p>
                        )}

                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="ml-5 mt-1 space-y-1">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="text-sm text-black flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {project.technologies && project.technologies.length > 0 && (
                            <div className="mt-1 text-sm text-black">
                                <span className="font-bold">Technologies: </span>
                                {project.technologies.join(', ')}
                            </div>
                        )}

                        {(project.link || project.github) && (
                            <div className="mt-1 text-sm text-black">
                                {project.link && (
                                    <div>
                                        <span className="font-bold">Project Link: </span>
                                        <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="underline">
                                            {project.link}
                                        </a>
                                    </div>
                                )}
                                {project.github && (
                                    <div>
                                        <span className="font-bold">GitHub: </span>
                                        <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="underline">
                                            {project.github}
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
