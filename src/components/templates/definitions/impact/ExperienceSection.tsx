import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Experience } from '@/lib/types';
import { Calendar, MapPin, Building } from 'lucide-react';
import { AnimatedLink } from '@/components/animations';
import { useAnimation } from '@/lib/animations/animation-context';
import { normalizeUrl, formatUrlForDisplay } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';

interface ExperienceSectionProps extends ImpactProps {
    experience: Experience[];
}

export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    const { enabled } = useAnimation();

    if (!experience || experience.length === 0) return null;

    return (
        <section className="mb-10">
            <SectionHeading title="Work Experience" colors={colors} />
            <div className="space-y-10">
                {experience.map((job) => (
                    <div key={job.id} className="relative pl-6 border-l-2" style={{ borderColor: colors.borderColor }}>
                        <div
                            className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white"
                            style={{ backgroundColor: colors.primary }}
                        />

                        <div className="mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{job.position}</h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium mt-1" style={{ color: colors.primary }}>
                                <span className="flex items-center gap-1">
                                    {/* Using a simple span for company icon if BuildingNew is not available or just text */}
                                    {renderTextWithLinks(job.company)}
                                </span>
                                <span className="flex items-center gap-1 text-gray-500">
                                    <Calendar size={12} />
                                    {job.startDate} – {job.current ? 'Present' : job.endDate}
                                </span>
                                {job.location && (
                                    <span className="flex items-center gap-1 text-gray-500">
                                        <MapPin size={12} />
                                        {job.location}
                                    </span>
                                )}
                            </div>
                        </div>

                        <ul className="space-y-2 text-gray-700 mt-3 list-disc list-outside ml-4">
                            {job.description.map((desc, i) => (
                                <li key={i} className="pl-1">
                                    <span dangerouslySetInnerHTML={{ __html: desc }} />
                                </li>
                            ))}
                        </ul>

                        {/* Metadata: Team Size, Scale, URLs */}
                        {(job.teamSize || job.appSize || job.companyUrl || job.projectUrl) && (
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-600 font-medium">
                                {job.teamSize && (
                                    <span className="flex items-center gap-1">
                                        <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px]">Team:</span>
                                        {job.teamSize} people
                                    </span>
                                )}
                                {job.appSize && (
                                    <span className="flex items-center gap-1">
                                        <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px]">Scale:</span>
                                        {job.appSize}
                                    </span>
                                )}
                                {job.companyUrl && (
                                    <span className="flex items-center gap-1">
                                        <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px]">Site:</span>
                                        <AnimatedLink
                                            href={normalizeUrl(job.companyUrl)}
                                            external
                                            enabled={enabled}
                                            className="hover:text-gray-900"
                                            hoverColor={colors.primary}
                                        >
                                            {formatUrlForDisplay(job.companyUrl)}
                                        </AnimatedLink>
                                    </span>
                                )}
                                {job.projectUrl && (
                                    <span className="flex items-center gap-1">
                                        <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px]">Project:</span>
                                        <AnimatedLink
                                            href={normalizeUrl(job.projectUrl)}
                                            external
                                            enabled={enabled}
                                            className="hover:text-gray-900"
                                            hoverColor={colors.primary}
                                        >
                                            {formatUrlForDisplay(job.projectUrl)}
                                        </AnimatedLink>
                                    </span>
                                )}
                            </div>
                        )}

                        {job.technologies && job.technologies.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {job.technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-2 py-0.5 rounded font-medium"
                                        style={{
                                            backgroundColor: colors.badgeBg,
                                            color: colors.badgeText,
                                            border: `1px solid ${colors.badgeBorder || 'transparent'}`
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
