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
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
            style={{
                borderColor: colors.borderColor,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Professional Experience
            </h2>
            <div className="space-y-6">
                {experience.map((exp) => (
                    <div key={exp.id} className="border-l-[3px] pl-5 pb-6 last:pb-0" style={{ borderColor: colors.primaryLighter }}>
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 leading-tight">{exp.position}</h3>
                                <p className="text-lg font-bold mt-1" style={{ color: colors.primaryDark }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                            </div>
                            <div className="text-right text-sm text-slate-600 ml-4">
                                <p className="font-bold whitespace-nowrap">
                                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                </p>
                                {exp.location && <p className="mt-0.5">{exp.location}</p>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-2 text-slate-700 leading-relaxed mb-3">
                                {exp.description.map((item, idx) => (
                                    item && (
                                        <li key={idx} className="flex items-start leading-relaxed">
                                            <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                            <span className="flex-1">{renderTextWithLinks(item)}</span>
                                        </li>
                                    )
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {exp.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-slate-100 text-slate-700 px-3 py-1 rounded-md text-xs font-normal border border-slate-200"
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
