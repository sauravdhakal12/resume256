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
            <SectionHeading title="SKILLS" />
            <div className="space-y-2">
                {skills.technical && skills.technical.length > 0 && (
                    <div className="text-sm text-black">
                        <div className="font-bold">Programming Languages</div>
                        <div>{skills.technical.join(', ')}</div>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div className="text-sm text-black">
                        <div className="font-bold">Frameworks and Libraries</div>
                        <div>{skills.frameworks.join(', ')}</div>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div className="text-sm text-black">
                        <div className="font-bold">Tools and Platforms</div>
                        <div>{skills.tools.join(', ')}</div>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div className="text-sm text-black">
                        <div className="font-bold">Languages</div>
                        <div>{skills.languages.join(', ')}</div>
                    </div>
                )}
                {skills.other && skills.other.length > 0 && (
                    <div className="text-sm text-black">
                        <div className="font-bold">Other Skills</div>
                        <div>{skills.other.join(', ')}</div>
                    </div>
                )}
            </div>
        </section>
    );
}
