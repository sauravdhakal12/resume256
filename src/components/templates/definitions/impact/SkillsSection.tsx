import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Skills } from '@/lib/types';
import { useAnimation } from '@/lib/animations/animation-context';

interface SkillsSectionProps extends ImpactProps {
    skills: Skills;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const { getAnimationProps } = useAnimation();
    const sectionAnim = getAnimationProps('section');
    const hasSkills = Object.values(skills).some(arr => arr && arr.length > 0);
    if (!hasSkills) return null;


    interface SkillCategoryProps {
        title: string;
        items?: string[];
        index: number;
        colors: any;
        getAnimationProps: any;
    }

    const SkillCategory = ({ title, items, index, colors, getAnimationProps }: SkillCategoryProps) => {
        const categoryAnimProps = getAnimationProps('item', { index });

        if (!items || items.length === 0) return null;
        return (
            <div className={categoryAnimProps.className} style={categoryAnimProps.style}>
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
        <section className={`mb-8 ${sectionAnim.className}`} style={sectionAnim.style}>
            <SectionHeading title="Skills" colors={colors} className="mb-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <SkillCategory title="Technical" items={skills.technical} index={0} colors={colors} getAnimationProps={getAnimationProps} />
                <SkillCategory title="Languages" items={skills.languages} index={1} colors={colors} getAnimationProps={getAnimationProps} />
                <SkillCategory title="Frameworks" items={skills.frameworks} index={2} colors={colors} getAnimationProps={getAnimationProps} />
                <SkillCategory title="Tools" items={skills.tools} index={3} colors={colors} getAnimationProps={getAnimationProps} />
            </div>
        </section>
    );
}
