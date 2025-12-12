import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Projects" colors={colors} />
            <div className="space-y-4 pl-3">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold" style={{ color: colors.primary }}>{project.name}</h3>
                            {(project.link || project.github) && (
                                <div className="text-xs text-slate-600 flex gap-2">
                                    {project.link && (
                                        <a
                                            href={normalizeUrl(project.link)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-normal transition-colors"
                                            style={{ color: 'inherit' }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                                        >
                                            [Demo]
                                        </a>
                                    )}
                                    {project.github && (
                                        <a
                                            href={normalizeUrl(project.github)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-normal transition-colors"
                                            style={{ color: 'inherit' }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                                        >
                                            [Code]
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>

                        {project.description && (
                            <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                        )}

                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="ml-5 space-y-1">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {project.technologies && project.technologies.length > 0 && (
                            <div className="mt-2 text-xs text-slate-600">
                                <span className="font-bold" style={{ color: colors.primary }}>Technologies:</span> {project.technologies.join(', ')}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
