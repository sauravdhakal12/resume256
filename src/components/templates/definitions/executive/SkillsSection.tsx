import { ResumeContent } from '@/lib/types';
import SidebarHeading from './SidebarHeading';
import { ExecutiveColors } from './types';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    colors: ExecutiveColors;
}

/**
 * Skills/Expertise section for sidebar
 */
export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.languages?.length ||
        skills.frameworks?.length ||
        skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-10">
            <SidebarHeading title="Expertise" colors={colors} />
            <div className="space-y-5 text-sm">
                <SkillCategory label="Technical" skills={skills.technical} colors={colors} />
                <SkillCategory label="Languages" skills={skills.languages} colors={colors} />
                <SkillCategory label="Frameworks" skills={skills.frameworks} colors={colors} />
                <SkillCategory label="Tools" skills={skills.tools} colors={colors} />
            </div>
        </section>
    );
}

interface SkillCategoryProps {
    label: string;
    skills?: string[];
    colors: ExecutiveColors;
}

import { useAnimation } from '@/lib/animations/animation-context';

function SkillCategory({ label, skills, colors }: SkillCategoryProps) {
    const { getAnimationProps } = useAnimation();

    if (!skills || skills.length === 0) return null;

    return (
        <div>
            <h3
                className={`font-bold mb-3 text-xs uppercase tracking-wider ${getAnimationProps('item').className}`}
                style={{
                    color: colors.primaryLighter,
                    ...getAnimationProps('item', { delay: 0 }).style
                }}
            >
                {label}
            </h3>
            <div className="space-y-2">
                {skills.map((skill, idx) => {
                    const animProps = getAnimationProps('item', { index: idx });
                    return (
                        <div
                            key={idx}
                            className={`text-slate-200 leading-relaxed flex items-start ${animProps.className}`}
                            style={animProps.style}
                        >
                            <span className="mr-2 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                            <span className="flex-1">{skill}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
