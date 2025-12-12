import { Project } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ProjectsSectionProps {
    projects: Project[];
    colors: any;
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section
            className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
            style={{
                borderColor: colors.accent4,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}
        >
            <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent4Dark }}>Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-white p-4 rounded-xl border border-neutral-300"
                        style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.12))', isolation: 'isolate' }}
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                        <p className="text-gray-800 text-sm mb-3">{project.description}</p>
                        {project.technologies && project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                                {project.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-white px-2 py-1 rounded text-xs font-normal"
                                        style={{
                                            color: colors.accentText,
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                            WebkitPrintColorAdjust: 'exact'
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                        <div className="flex gap-3 text-sm">
                            {project.link && (
                                <a
                                    href={normalizeUrl(project.link)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline font-normal"
                                    style={{ color: colors.primary }}
                                >
                                    Live
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={normalizeUrl(project.github)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline font-normal"
                                    style={{ color: colors.primary }}
                                >
                                    Code
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
