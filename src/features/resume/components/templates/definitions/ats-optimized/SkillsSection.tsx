import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.frameworks?.length ||
        skills.tools?.length ||
        skills.languages?.length ||
        skills.other?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Technical Skills" />
            <div className="space-y-2">
                {skills.technical && skills.technical.length > 0 && (
                    <div className="text-sm text-black">
                        <span className="font-bold">Programming Languages: </span>
                        {skills.technical.join(', ')}
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div className="text-sm text-black">
                        <span className="font-bold">Frameworks and Libraries: </span>
                        {skills.frameworks.join(', ')}
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div className="text-sm text-black">
                        <span className="font-bold">Tools and Platforms: </span>
                        {skills.tools.join(', ')}
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div className="text-sm text-black">
                        <span className="font-bold">Languages: </span>
                        {skills.languages.join(', ')}
                    </div>
                )}
                {skills.other && skills.other.length > 0 && (
                    <div className="text-sm text-black">
                        <span className="font-bold">Other Skills: </span>
                        {skills.other.join(', ')}
                    </div>
                )}
            </div>
        </section>
    );
}
