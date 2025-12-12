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
            <SectionHeading title="Academic & Professional Experience" colors={colors} />
            <div className="space-y-5">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{exp.position}</h3>
                                <p className="text-slate-800 italic" style={{ fontFamily: 'serif' }}>{renderTextWithLinks(exp.company, 'italic')}</p>
                            </div>
                            <div className="text-right text-sm text-slate-700 ml-4" style={{ fontFamily: 'serif' }}>
                                <p className="whitespace-nowrap">
                                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                                </p>
                                {exp.location && <p className="mt-0.5 italic">{exp.location}</p>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-6" style={{ fontFamily: 'serif' }}>
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <p className="text-xs text-slate-600 mt-2 italic" style={{ fontFamily: 'serif' }}>
                                <span className="font-bold">Technologies:</span> {exp.technologies.join(', ')}
                            </p>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1" style={{ fontFamily: 'serif' }}>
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
