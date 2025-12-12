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
        <section className="mb-10 pb-8 border-b border-slate-200">
            <SectionHeading title="Experience" />
            <div className="space-y-8">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                            <span className="text-sm text-slate-500 font-normal whitespace-nowrap ml-4">
                                {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                            </span>
                        </div>
                        <p className="text-slate-600 font-normal mb-3">{renderTextWithLinks(exp.company, 'font-normal')}</p>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-2 text-slate-700 text-sm leading-relaxed">
                                {exp.description.map((item, idx) => (
                                    item && (
                                        <li key={idx} className="flex items-start leading-relaxed">
                                            <span className="mr-3 text-slate-400 leading-relaxed">—</span>
                                            <span className="flex-1">{renderTextWithLinks(item)}</span>
                                        </li>
                                    )
                                ))}
                            </ul>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
                                            className="underline text-slate-600"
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
                                            className="underline text-slate-600"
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
