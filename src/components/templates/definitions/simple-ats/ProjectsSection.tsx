import { Project } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="PROJECTS" />
            <div className="space-y-4">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="font-bold text-black">{project.name}</div>
                        {project.description && (
                            <p className="text-sm text-black mt-1">{project.description}</p>
                        )}

                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="ml-6 mt-1 space-y-1">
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
                                Technologies: {project.technologies.join(', ')}
                            </div>
                        )}

                        {project.link && (
                            <div className="mt-1 text-sm text-black">
                                Project Link: {project.link}
                            </div>
                        )}

                        {project.github && (
                            <div className="mt-1 text-sm text-black">
                                GitHub: {project.github}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
