import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import SectionHeading from './SectionHeading';

interface ExperienceSectionProps {
    experience: Experience[];
}

/**
 * Experience section with double-dash dates and metadata
 */
export default function ExperienceSection({ experience }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Experience" />
            <div className="space-y-4 mt-3">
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
            <div className="flex justify-between items-baseline">
                <span className="font-bold text-black">{exp.position}</span>
                <span className="text-sm italic text-black">
                    {exp.startDate} -- {exp.current ? 'Present' : exp.endDate}
                </span>
            </div>
            <div className="flex justify-between items-baseline text-sm mb-2">
                <span className="italic text-black">{renderTextWithLinks(exp.company, 'italic')}</span>
                <span className="italic text-black">{exp.location}</span>
            </div>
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
        <ul className="list-none space-y-1 ml-4">
            {description.map((item, idx) => (
                <li key={idx} className="text-sm text-black relative pl-3">
                    <span className="absolute left-0">•</span>
                    {renderTextWithLinks(item)}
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
        <div className="mt-2 text-sm text-black ml-4 flex flex-wrap gap-x-3 gap-y-1">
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
    );
}
