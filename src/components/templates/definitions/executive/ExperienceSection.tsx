import { Experience } from '@/lib/types';
import { normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import MainHeading from './MainHeading';
import { ExecutiveColors } from './types';

import { useAnimation } from '@/lib/animations/animation-context';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: ExecutiveColors;
}

/**
 * Professional experience section with badges and metadata
 */
export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-9">
            <MainHeading title="Professional Experience" colors={colors} />
            <div className="space-y-7">
                {experience.map((exp, idx) => (
                    <ExperienceItem key={exp.id} experience={exp} colors={colors} index={idx} />
                ))}
            </div>
        </section>
    );
}

interface ExperienceItemProps {
    experience: Experience;
    colors: ExecutiveColors;
    index?: number;
}

function ExperienceItem({ experience: exp, colors, index = 0 }: ExperienceItemProps) {
    const { getAnimationProps } = useAnimation();
    const animProps = getAnimationProps('item', { index });

    return (
        <div
            className={animProps.className}
            style={animProps.style}
        >
            <div className="mb-3">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{exp.position}</h3>
                <div className="flex justify-between items-baseline mt-1">
                    <p className="font-bold" style={{ color: colors.accentText }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                    <p className="text-sm text-slate-600 font-bold whitespace-nowrap ml-4">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                </div>
                {exp.location && <p className="text-sm text-slate-600 mt-0.5">{exp.location}</p>}
            </div>
            <ExperienceDescription description={exp.description} colors={colors} />
            <ExperienceTechnologies technologies={exp.technologies} colors={colors} />
            <ExperienceMetadata experience={exp} colors={colors} />
        </div>
    );
}

interface ExperienceDescriptionProps {
    description?: string[];
    colors: ExecutiveColors;
}

function ExperienceDescription({ description, colors }: ExperienceDescriptionProps) {
    if (!description || description.length === 0) return null;

    return (
        <ul className="space-y-2 text-slate-700 leading-relaxed">
            {description.map((item, i) => (
                <li key={i} className="flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                </li>
            ))}
        </ul>
    );
}

interface ExperienceTechnologiesProps {
    technologies?: string[];
    colors: ExecutiveColors;
}

function ExperienceTechnologies({ technologies, colors }: ExperienceTechnologiesProps) {
    if (!technologies || technologies.length === 0) return null;

    return (
        <div className="mt-3 flex flex-wrap gap-2">
            {technologies.map((tech, idx) => (
                <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-bold border"
                    style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                    }}
                >
                    {tech}
                </span>
            ))}
        </div>
    );
}

interface ExperienceMetadataProps {
    experience: Experience;
    colors: ExecutiveColors;
}

import { AnimatedLink } from '@/components/animations';

function ExperienceMetadata({ experience: exp, colors }: ExperienceMetadataProps) {
    const { enabled } = useAnimation();
    const hasMetadata = exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl;
    if (!hasMetadata) return null;

    return (
        <div className="mt-3 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
            {exp.teamSize && (
                <span><span className="font-bold">Team:</span> {exp.teamSize}</span>
            )}
            {exp.appSize && (
                <span><span className="font-bold">Scale:</span> {exp.appSize}</span>
            )}
            {exp.companyUrl && (
                <span style={{ color: colors.primary }}>
                    <span className="font-bold text-slate-600">Contract:</span>{' '}
                    <AnimatedLink
                        href={normalizeUrl(exp.companyUrl)}
                        external
                        enabled={enabled}
                        className="hover:underline"
                        hoverColor={colors.accentTextHover}
                    >
                        {exp.companyUrl}
                    </AnimatedLink>
                </span>
            )}
            {exp.projectUrl && (
                <span style={{ color: colors.primary }}>
                    <span className="font-bold text-slate-600">Project:</span>{' '}
                    <AnimatedLink
                        href={normalizeUrl(exp.projectUrl)}
                        external
                        enabled={enabled}
                        className="hover:underline"
                        hoverColor={colors.accentTextHover}
                    >
                        {exp.projectUrl}
                    </AnimatedLink>
                </span>
            )}
        </div>
    );
}
