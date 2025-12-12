import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';
import { SidebarProColors } from './types';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    colors: SidebarProColors;
}

/**
 * Skills section for sidebar with categorized skills
 */
export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.frameworks?.length ||
        skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Skills" colors={colors} />
            <div className="space-y-3">
                <SkillCategory label="Languages" skills={skills.technical} />
                <SkillCategory label="Frameworks" skills={skills.frameworks} />
                <SkillCategory label="Tools" skills={skills.tools} />
            </div>
        </section>
    );
}

interface SkillCategoryProps {
    label: string;
    skills?: string[];
}

function SkillCategory({ label, skills }: SkillCategoryProps) {
    if (!skills || skills.length === 0) return null;

    return (
        <div className="text-sm">
            <div className="font-bold text-slate-700 mb-1">{label}</div>
            <div className="text-slate-600 text-xs leading-relaxed">
                {skills.join(' • ')}
            </div>
        </div>
    );
}
