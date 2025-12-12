import { ResumeContent } from '@/lib/types';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import SummarySection from './SummarySection';
import { SidebarProColors } from './types';

interface SidebarProps {
    education: ResumeContent['education'];
    skills: ResumeContent['skills'];
    summary?: string;
    colors: SidebarProColors;
}

/**
 * Left sidebar containing education, skills, and summary sections
 */
export default function Sidebar({ education, skills, summary, colors }: SidebarProps) {
    return (
        <aside
            className="w-[35%] p-6 border-r-2"
            style={{ backgroundColor: colors.badgeBg, borderColor: colors.badgeBorder }}
        >
            <EducationSection education={education} colors={colors} />
            <SkillsSection skills={skills} colors={colors} />
            <SummarySection summary={summary} colors={colors} />
        </aside>
    );
}
