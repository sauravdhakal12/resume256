import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
}

export default function ExperienceSection({ experience }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Experience" />
            <div className="space-y-5">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                            <span className="text-sm text-slate-600">
                                {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
                            </span>
                        </div>
                        <p className="text-slate-700 font-bold mb-2">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                        {exp.location && <p className="text-sm text-slate-600 mb-2">{exp.location}</p>}
                        <ul className="space-y-1 text-slate-700 text-sm ml-4">
                            {exp.description.map((desc, idx) => (
                                <li key={idx} className="flex items-start leading-relaxed">
                                    <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                                    <span className="flex-1">{renderTextWithLinks(desc)}</span>
                                </li>
                            ))}
                        </ul>
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-sm text-slate-600 ml-4 flex flex-wrap gap-x-3 gap-y-1">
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
                                            className="underline text-slate-700"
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
                                            className="underline text-slate-700"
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
