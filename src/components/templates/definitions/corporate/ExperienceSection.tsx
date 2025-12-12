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
                    <div key={exp.id}>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-base font-bold" style={{ fontFamily: 'serif', color: colors.accentText }}>{exp.position}</h3>
                                <p className="text-slate-800 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                            </div>
                            <div className="text-right text-sm text-slate-700 font-normal ml-4">
                                <p className="whitespace-nowrap">
                                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                                </p>
                                {exp.location && <p className="mt-0.5">{exp.location}</p>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-3 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <p className="text-xs text-slate-600 mt-2 ml-4">
                                <span className="font-bold">Technologies:</span> {exp.technologies.join(', ')}
                            </p>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-xs text-slate-600 ml-4 flex flex-wrap gap-x-3 gap-y-1">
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
                                            style={{ color: colors.accentText }}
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
                                            style={{ color: colors.accentText }}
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
