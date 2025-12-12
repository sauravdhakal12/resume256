import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { SidebarProColors } from './types';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: SidebarProColors;
}

/**
 * Work experience section for main content area
 */
export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-6">
            <h2
                className="text-sm font-bold uppercase tracking-wider mb-4 pb-1 border-b"
                style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}
            >
                Experience
            </h2>
            <div className="space-y-5">
                {experience.map((exp) => (
                    <ExperienceItem key={exp.id} experience={exp} colors={colors} />
                ))}
            </div>
        </section>
    );
}

interface ExperienceItemProps {
    experience: Experience;
    colors: SidebarProColors;
}

function ExperienceItem({ experience: exp, colors }: ExperienceItemProps) {
    return (
        <div>
            <div className="flex justify-between items-start mb-1">
                <div>
                    <h3 className="font-bold text-slate-900">{exp.position}</h3>
                    <div className="text-sm text-slate-700 italic">
                        {renderTextWithLinks(exp.company, 'italic')}
                        {exp.location && <> | {exp.location}</>}
                    </div>
                </div>
                <div className="text-xs text-slate-500 text-right whitespace-nowrap ml-4">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </div>
            </div>
            <ExperienceDescription description={exp.description} colors={colors} />
            <ExperienceTechnologies technologies={exp.technologies} />
            <ExperienceMetadata experience={exp} colors={colors} />
        </div>
    );
}

interface ExperienceDescriptionProps {
    description?: string[];
    colors: SidebarProColors;
}

function ExperienceDescription({ description, colors }: ExperienceDescriptionProps) {
    if (!description || description.length === 0) return null;

    return (
        <ul className="list-none space-y-1 mt-2">
            {description.map((item, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                </li>
            ))}
        </ul>
    );
}

interface ExperienceTechnologiesProps {
    technologies?: string[];
}

function ExperienceTechnologies({ technologies }: ExperienceTechnologiesProps) {
    if (!technologies || technologies.length === 0) return null;

    return (
        <div className="mt-2 text-xs text-slate-500">
            <span className="font-bold">Tech:</span> {technologies.join(', ')}
        </div>
    );
}

interface ExperienceMetadataProps {
    experience: Experience;
    colors: SidebarProColors;
}

function ExperienceMetadata({ experience: exp, colors }: ExperienceMetadataProps) {
    const hasMetadata = exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl;
    if (!hasMetadata) return null;

    return (
        <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
    );
}
