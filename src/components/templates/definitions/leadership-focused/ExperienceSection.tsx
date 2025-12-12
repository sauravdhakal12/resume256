import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
}

/**
 * Professional Experience section with metrics focus
 */
export default function ExperienceSection({ experience }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Professional Experience" />
            <div className="space-y-5">
                {experience.map((exp) => (
                    <ExperienceItem key={exp.id} experience={exp} />
                ))}
            </div>
        </section>
    );
}

interface ExperienceItemProps {
    experience: Experience;
}

function ExperienceItem({ experience: exp }: ExperienceItemProps) {
    return (
        <div>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                    <p className="text-slate-700 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                </div>
                <div className="text-right text-sm text-slate-600">
                    {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
                </div>
            </div>
            {exp.location && <p className="text-sm text-slate-600 mb-2">{exp.location}</p>}
            <ExperienceDescription description={exp.description} />
            <ExperienceMetadata experience={exp} />
        </div>
    );
}

interface ExperienceDescriptionProps {
    description?: string[];
}

function ExperienceDescription({ description }: ExperienceDescriptionProps) {
    if (!description || description.length === 0) return null;

    return (
        <ul className="space-y-1 text-slate-700 ml-4">
            {description.map((desc, idx) => (
                <li key={idx} className="text-sm flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                    <span className="flex-1">{renderTextWithLinks(desc)}</span>
                </li>
            ))}
        </ul>
    );
}

interface ExperienceMetadataProps {
    experience: Experience;
}

function ExperienceMetadata({ experience: exp }: ExperienceMetadataProps) {
    const hasMetadata = exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl;
    if (!hasMetadata) return null;

    return (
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
    );
}
