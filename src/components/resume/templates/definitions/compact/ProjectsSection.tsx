import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Projects" />
            <div className="space-y-3.5">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-gray-900">{project.name}</h3>
                            <div className="flex gap-2.5 text-xs ml-3">
                                {project.link && (
                                    <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:text-brand-secondary font-bold transition-colors">
                                        Demo
                                    </a>
                                )}
                                {project.github && (
                                    <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:text-brand-secondary font-bold transition-colors">
                                        Code
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="text-gray-700 text-xs mt-1 leading-relaxed">{project.description}</p>
                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="mt-1.5 space-y-1 text-xs text-gray-700 leading-relaxed">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-2 text-gray-500 leading-relaxed">•</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {project.technologies && project.technologies.length > 0 && (
                            <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                                <span className="font-bold">Tech:</span> {project.technologies.join(', ')}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
