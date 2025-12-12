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
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent3 }}>
            <div className="mb-5 font-bold" style={{ color: colors.accent3Dark || colors.accent3 }}>
                <span className="text-slate-500">$</span> git log --experience
            </div>
            <div className="ml-4 space-y-7">
                {experience.map((exp) => (
                    <div key={exp.id} className="border-l-[3px] pl-5" style={{ borderColor: colors.accent3 }}>
                        <div className="text-sm mb-2 font-bold" style={{ color: colors.primaryLighter }}>
                            commit {exp.id.substring(0, 8)}
                        </div>
                        <div className="mb-3">
                            <h3 className="text-lg font-bold text-white leading-tight">{exp.position}</h3>
                            <p className="font-bold mt-1" style={{ color: colors.accent3Dark || colors.accent3 }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                            <div className="text-xs text-slate-400 mt-1.5 font-normal">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                {exp.location && ` • ${exp.location}`}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-200 mb-3 leading-relaxed">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryLight }}>+</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {exp.technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 rounded-lg text-xs border-2 font-normal shadow-sm"
                                        style={{
                                            backgroundColor: colors.skillBadge4Bg,
                                            color: colors.skillBadge4Text,
                                            borderColor: colors.skillBadge4Border
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-3 text-xs flex flex-wrap gap-x-3 gap-y-1 text-gray-600">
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
                                            style={{ color: colors.accent1 }}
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
                                            style={{ color: colors.accent1 }}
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
