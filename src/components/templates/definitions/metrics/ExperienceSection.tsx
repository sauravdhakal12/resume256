import { Experience } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';
import { highlightMetrics } from './utils';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: any;
}

export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Professional Experience" colors={colors} />
            <div className="space-y-5">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                            <div>
                                <h3 className="text-base font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                                <div className="text-sm text-slate-700 font-normal">{renderTextWithLinks(exp.company, 'font-normal')} • {exp.location}</div>
                            </div>
                            <div className="text-sm text-slate-600 font-bold">
                                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </div>
                        </div>

                        <ul className="list-none space-y-2 mt-3 ml-4">
                            {exp.description.map((item, idx) => (
                                <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                    <span className="flex-1">{highlightMetrics(item, colors)}</span>
                                </li>
                            ))}
                        </ul>

                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {exp.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs px-2 py-1 rounded border"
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
