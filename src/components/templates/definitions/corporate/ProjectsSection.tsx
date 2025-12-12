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
        <section className="mb-8">
            <SectionHeading title="Key Projects" colors={colors} />
            <div className="space-y-5">
                {projects.map((project) => (
                    <div key={project.id}>
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-base font-bold" style={{ fontFamily: 'serif', color: colors.accentText }}>{project.name}</h3>
                            <div className="flex gap-3 text-xs font-bold ml-4">
                                {project.link && (
                                    <a
                                        href={normalizeUrl(project.link)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline transition-colors"
                                        style={{ color: colors.accentText }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                                    >
                                        View Demo
                                    </a>
                                )}
                                {project.github && (
                                    <a
                                        href={normalizeUrl(project.github)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline transition-colors"
                                        style={{ color: colors.accentText }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                                    >
                                        View Code
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="text-slate-700 text-sm mb-2 leading-relaxed">{project.description}</p>
                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-3 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {project.technologies && project.technologies.length > 0 && (
                            <p className="text-xs text-slate-600 mt-2 ml-4">
                                <span className="font-bold">Technologies:</span> {project.technologies.join(', ')}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
