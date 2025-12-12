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
        <section className="mb-6">
            <SectionHeading title="Professional Experience" colors={colors} />
            <div className="space-y-4 pl-3">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                            <div>
                                <h3 className="font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                                <div className="text-sm text-slate-700">{renderTextWithLinks(exp.company)} | {exp.location}</div>
                            </div>
                            <div className="text-sm text-slate-600 font-normal">
                                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </div>
                        </div>

                        <ul className="ml-5 space-y-1.5 mt-2">
                            {exp.description.map((item, idx) => (
                                <li key={idx} className="text-sm text-slate-700 leading-relaxed flex items-start">
                                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
                                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                                </li>
                            ))}
                        </ul>

                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="mt-2 text-xs text-slate-600">
                                <span className="font-bold" style={{ color: colors.primary }}>Technologies:</span> {exp.technologies.join(', ')}
                            </div>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
                                {exp.teamSize && (
                                    <span><span className="font-bold" style={{ color: colors.primary }}>Team:</span> {exp.teamSize}</span>
                                )}
                                {exp.appSize && (
                                    <span><span className="font-bold" style={{ color: colors.primary }}>Scale:</span> {exp.appSize}</span>
                                )}
                                {exp.companyUrl && (
                                    <span>
                                        <span className="font-bold" style={{ color: colors.primary }}>Contract:</span>{' '}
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
                                        <span className="font-bold" style={{ color: colors.primary }}>Project:</span>{' '}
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
