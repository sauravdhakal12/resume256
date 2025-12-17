import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Skills } from '@/lib/types';

interface SkillsSectionProps extends ImpactProps {
    skills: Skills;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills = Object.values(skills).some(arr => arr && arr.length > 0);
    if (!hasSkills) return null;

    const SkillCategory = ({ title, items }: { title: string, items?: string[] }) => {
        if (!items || items.length === 0) return null;
        return (
            <div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-gray-500">
                    {title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                    {items.map((skill, i) => (
                        <span
                            key={i}
                            className="text-xs font-semibold px-2.5 py-1 rounded shadow-sm"
                            style={{
                                backgroundColor: colors.primaryLight,
                                color: colors.primaryDark
                            }}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section className="mb-8">
            <SectionHeading title="Skills" colors={colors} className="mb-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <SkillCategory title="Technical" items={skills.technical} />
                <SkillCategory title="Languages" items={skills.languages} />
                <SkillCategory title="Frameworks" items={skills.frameworks} />
                <SkillCategory title="Tools" items={skills.tools} />
            </div>
        </section>
    );
}
