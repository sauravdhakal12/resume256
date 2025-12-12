import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';
import { highlightMetrics } from './utils';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Key Projects & Achievements" colors={colors} />
            <div className="space-y-4">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-base font-bold" style={{ color: colors.primary }}>{project.name}</h3>
                            {(project.link || project.github) && (
                                <div className="text-xs text-slate-600 flex gap-2">
                                    {project.link && (
                                        <a
                                            href={normalizeUrl(project.link)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold transition-colors"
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
                                            className="font-bold transition-colors"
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
                            <p className="text-sm text-slate-700 mb-2">{highlightMetrics(project.description, colors)}</p>
                        )}

                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="list-none space-y-1.5 ml-4">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                        <span className="flex-1">{highlightMetrics(highlight, colors)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {project.technologies && project.technologies.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                {project.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs px-2 py-1 rounded border"
                                        style={{
                                            backgroundColor: colors.badgeBg,
                                            color: colors.badgeText,
                                            borderColor: colors.badgeBorder
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
