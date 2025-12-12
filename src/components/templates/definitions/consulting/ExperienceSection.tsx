import { Experience } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: any;
}

export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-8">
            <SectionHeading title="Professional Experience" colors={colors} />
            <div className="space-y-6">
                {experience.map((exp) => (
                    <div key={exp.id} className="border-l-4 pl-5" style={{ borderColor: colors.primaryLight }}>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-base font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                                <p className="text-slate-800 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                            </div>
                            <div className="text-right text-sm text-slate-700 font-bold ml-4">
                                <p className="whitespace-nowrap">
                                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                                </p>
                                {exp.location && <p className="mt-0.5 text-xs">{exp.location}</p>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {exp.technologies.map((tech, i) => (
                                    <span key={i} className="px-2 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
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
