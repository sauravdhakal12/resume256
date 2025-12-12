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
            <SectionHeading title="Key Projects & Achievements" colors={colors} />
            <div className="space-y-5">
                {projects.map((project) => (
                    <div key={project.id} className="p-5 border-l-4" style={{ backgroundColor: colors.badgeBg, borderColor: colors.primary }}>
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-base font-bold" style={{ color: colors.primary }}>{project.name}</h3>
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
                                        Demo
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
                                        Code
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="text-slate-700 text-sm mb-3 leading-relaxed font-normal">{project.description}</p>
                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {project.technologies && project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} className="bg-white text-slate-700 px-2 py-1 text-xs font-bold border" style={{ borderColor: colors.badgeBorder }}>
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
