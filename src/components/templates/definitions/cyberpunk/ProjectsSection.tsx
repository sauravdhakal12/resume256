import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
            style={{
                borderColor: colors.accent2,
                boxShadow: `0 10px 15px ${colors.accent2}1A, 0 4px 6px ${colors.accent2}0D`,
                filter: `drop-shadow(0 4px 8px ${colors.accent2}14)`,
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}>
            <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
                style={{ color: colors.accent2Dark }}>
                <span className="mr-3" style={{ color: colors.primary }}>{'//'}</span> PROJECTS.DEPLOYED
            </h2>
            <div className="space-y-6">
                {projects.map((project) => (
                    <div key={project.id} className="border-2 border-slate-800 bg-slate-950/50 p-5">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold font-mono" style={{ color: colors.primaryLighter }}>&gt; {project.name}</h3>
                            <div className="flex gap-3 text-xs font-mono ml-4">
                                {project.link && (
                                    <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="transition-colors border px-2 py-1"
                                        style={{
                                            color: colors.primaryLight,
                                            borderColor: `${colors.primary}80`
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                                        [DEMO]
                                    </a>
                                )}
                                {project.github && (
                                    <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="transition-colors border px-2 py-1"
                                        style={{
                                            color: colors.accent2Dark,
                                            borderColor: `${colors.accent2}80`
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accent2 || ''}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accent2Dark || ''}>
                                        [CODE]
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="text-slate-200 text-sm mb-4 leading-relaxed">{project.description}</p>
                        {project.highlights && project.highlights.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                                {project.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-3 flex-shrink-0 font-mono leading-relaxed" style={{ color: colors.accent2 }}>+</span>
                                        <span className="flex-1">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {project.technologies && project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} className="px-3 py-1 border text-xs font-mono font-bold"
                                        style={{
                                            backgroundColor: colors.skillBadge2Bg,
                                            color: colors.skillBadge2Text,
                                            borderColor: `${colors.accent2}66`
                                        }}>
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
