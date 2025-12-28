import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
}

/**
 * Technical skills section with categorized rows
 */
export default function SkillsSection({ skills }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.frameworks?.length ||
        skills.tools?.length ||
        skills.other?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Technical Skills" />
            <div className="mt-3 space-y-1">
                <SkillRow label="Languages" skills={skills.technical} />
                <SkillRow label="Frameworks" skills={skills.frameworks} />
                <SkillRow label="Developer Tools" skills={skills.tools} />
                <SkillRow label="Libraries" skills={skills.other} />
            </div>
        </section>
    );
}

interface SkillRowProps {
    label: string;
    skills?: string[];
}

function SkillRow({ label, skills }: SkillRowProps) {
    if (!skills || skills.length === 0) return null;

    return (
        <div className="text-sm text-black">
            <span className="font-bold">{label}: </span>
            <span>{skills.join(', ')}</span>
        </div>
    );
}
