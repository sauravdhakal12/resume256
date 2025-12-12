import { Education } from '@/lib/types';
import MainHeading from './MainHeading';
import { ExecutiveColors } from './types';

import { useAnimation } from '@/lib/animations/animation-context';

interface EducationSectionProps {
    education: Education[];
    colors: ExecutiveColors;
}

/**
 * Education section with achievements
 */
export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section>
            <MainHeading title="Education" colors={colors} />
            <div className="space-y-5">
                {education.map((edu, idx) => (
                    <EducationItem key={edu.id} education={edu} colors={colors} index={idx} />
                ))}
            </div>
        </section>
    );
}

interface EducationItemProps {
    education: Education;
    colors: ExecutiveColors;
    index?: number;
}

function EducationItem({ education: edu, colors, index = 0 }: EducationItemProps) {
    const { getAnimationProps } = useAnimation();
    const animProps = getAnimationProps('item', { index });

    return (
        <div className={animProps.className} style={animProps.style}>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">
                {edu.degree}
                {edu.field && ` in ${edu.field}`}
            </h3>
            <div className="flex justify-between items-baseline mt-1">
                <p className="font-bold" style={{ color: colors.accentText }}>{edu.institution}</p>
                <p className="text-sm text-slate-600 font-bold whitespace-nowrap ml-4">{edu.startDate} - {edu.endDate}</p>
            </div>
            {edu.location && <p className="text-sm text-slate-600 mt-0.5">{edu.location}</p>}
            {edu.gpa && <p className="text-sm text-slate-700 mt-2 font-normal">GPA: {edu.gpa}</p>}
            <EducationAchievements achievements={edu.achievements} colors={colors} />
        </div>
    );
}

interface EducationAchievementsProps {
    achievements?: string[];
    colors: ExecutiveColors;
}

function EducationAchievements({ achievements, colors }: EducationAchievementsProps) {
    if (!achievements || achievements.length === 0) return null;

    return (
        <ul className="mt-3 space-y-2 text-sm text-slate-700 leading-relaxed">
            {achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
                    <span className="flex-1">{achievement}</span>
                </li>
            ))}
        </ul>
    );
}
