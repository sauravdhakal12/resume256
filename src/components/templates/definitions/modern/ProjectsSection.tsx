import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
            style={{
                borderColor: colors.borderColor,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="border-2 rounded-xl p-5 transition-colors bg-gradient-to-br from-white to-slate-50"
                        style={{
                            borderColor: '#e2e8f0',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = colors.primaryLighter}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                    >
                        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                            {project.name}
                        </h3>
                        <p className="text-slate-700 text-sm mb-3 leading-relaxed">{project.description}</p>
                        {project.technologies && project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {project.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-2.5 py-1 rounded-md text-xs font-normal border"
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
                        <div className="flex gap-4 text-sm">
                            {project.link && (
                                <a
                                    href={normalizeUrl(project.link)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold transition-colors"
                                    style={{ color: colors.accentText }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                                >
                                    View Project →
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={normalizeUrl(project.github)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold transition-colors"
                                    style={{ color: colors.accentText }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                                    onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                                >
                                    View Code →
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
