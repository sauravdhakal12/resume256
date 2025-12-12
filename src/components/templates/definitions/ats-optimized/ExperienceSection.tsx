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
        <section className="mb-6">
            <SectionHeading title="Professional Experience" />
            <div className="space-y-4">
                {experience.map((exp) => (
                    <div key={exp.id}>
                        <div className="mb-1">
                            <div className="font-bold text-black">{exp.position}</div>
                            <div className="text-sm text-black">{renderTextWithLinks(exp.company)}, {exp.location}</div>
                            <div className="text-sm text-black">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                            </div>
                        </div>

                        <ul className="ml-5 space-y-1">
                            {exp.description.map((item, idx) => (
                                <li key={idx} className="text-sm text-black leading-relaxed flex items-start">
                                    <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                                </li>
                            ))}
                        </ul>

                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="mt-2 text-sm text-black">
                                <span className="font-bold">Technologies Used: </span>
                                {exp.technologies.join(', ')}
                            </div>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-2 text-sm text-black flex flex-wrap gap-x-3 gap-y-1">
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
                                            className="underline"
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
                                            className="underline"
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
