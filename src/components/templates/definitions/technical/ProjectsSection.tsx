import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent4 }}>
            <div className="mb-5 font-bold" style={{ color: colors.accent4Dark || colors.accent4 }}>
                <span className="text-slate-500">$</span> npm run projects
            </div>
            <div className="ml-4 space-y-5">
                {projects.map((project) => (
                    <div key={project.id} className="border-2 border-slate-700 rounded-lg p-5 bg-slate-900/50">
                        <h3 className="text-lg font-bold text-white mb-3 leading-tight">📦 {project.name}</h3>
                        <p className="text-slate-200 text-sm mb-4 leading-relaxed">{project.description}</p>
                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryLight }}>✓</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {project.technologies && project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 rounded-lg text-xs border-2 font-normal shadow-sm"
                                        style={{
                                            backgroundColor: colors.skillBadge1Bg,
                                            color: colors.accent4Dark || colors.accent4,
                                            borderColor: colors.accent4
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                        <div className="flex gap-4 text-xs">
                            {project.link && (
                                <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors font-bold" style={{ color: colors.accent1 }}>
                                    🔗 Demo
                                </a>
                            )}
                            {project.github && (
                                <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors font-bold" style={{ color: colors.accent1 }}>
                                    💻 Repository
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
