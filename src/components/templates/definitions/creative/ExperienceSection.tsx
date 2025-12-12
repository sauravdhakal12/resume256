import { Experience } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: any;
}

export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section
            className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
            style={{
                borderColor: colors.accent3,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}
        >
            <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent3Dark }}>Experience</h2>
            <div className="space-y-6">
                {experience.map((exp) => (
                    <div key={exp.id} className="relative pl-6 border-l-4" style={{ borderColor: colors.primary }}>
                        <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: colors.primary }}></div>
                        <div className="mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                            <p className="text-lg font-bold" style={{ color: colors.primary }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                            <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                                <span className="font-normal">
                                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                </span>
                                {exp.location && <span>• {exp.location}</span>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-1 text-gray-800 mb-2 ml-4">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed text-gray-500">•</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {exp.technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 rounded text-xs font-normal"
                                        style={{
                                            backgroundColor: colors.badgeBg,
                                            color: colors.badgeText,
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                            WebkitPrintColorAdjust: 'exact'
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-3 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
                                {exp.teamSize && (
                                    <span><span className="font-bold">Team:</span> {exp.teamSize}</span>
                                )}
                                {exp.appSize && (
                                    <span><span className="font-bold">Scale:</span> {exp.appSize}</span>
                                )}
                                {exp.companyUrl && (
                                    <span>
                                        <span className="font-bold">Contract:</span>{' '}
                                        <a
                                            href={normalizeUrl(exp.companyUrl)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: colors.primary }}
                                            className="hover:underline"
                                        >
                                            {exp.companyUrl}
                                        </a>
                                    </span>
                                )}
                                {exp.projectUrl && (
                                    <span>
                                        <span className="font-bold">Project:</span>{' '}
                                        <a
                                            href={normalizeUrl(exp.projectUrl)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: colors.primary }}
                                            className="hover:underline"
                                        >
                                            {exp.projectUrl}
                                        </a>
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
