import { Experience } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { normalizeUrl } from '@/lib/utils/format-url';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
}

export default function ExperienceSection({ experience }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Experience" />
            <div className="space-y-3.5">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-start mb-1">
                            <div>
                                <h3 className="font-bold text-slate-900">{exp.position}</h3>
                                <p className="text-slate-700 font-bold text-xs mt-0.5">{renderTextWithLinks(exp.company, 'font-bold text-xs')}</p>
                            </div>
                            <div className="text-right text-xs text-slate-600 ml-3">
                                <p className="whitespace-nowrap font-bold">
                                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                </p>
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-1 text-slate-700 text-xs mt-1.5 leading-relaxed">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-2 text-slate-500 leading-relaxed">•</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                                <span className="font-bold">Tech:</span> {exp.technologies.join(', ')}
                            </p>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-1.5 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1 leading-relaxed">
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
                                            className="hover:underline text-slate-700"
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
                                            className="hover:underline text-slate-700"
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
