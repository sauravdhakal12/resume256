import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
}

/**
 * Skills section with grid layout
 */
export default function SkillsSection({ skills }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.languages?.length ||
        skills.frameworks?.length ||
        skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Skills" />
            <div className="grid grid-cols-2 gap-4">
                <SkillCategory label="Technical" skills={skills.technical} />
                <SkillCategory label="Languages" skills={skills.languages} />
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
        <div>
            <h3 className="font-bold text-slate-800 mb-2 text-sm">{label}</h3>
            <p className="text-sm text-slate-700">{skills.join(', ')}</p>
        </div>
    );
}
