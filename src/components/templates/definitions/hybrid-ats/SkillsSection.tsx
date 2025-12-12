import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.frameworks?.length ||
        skills.tools?.length ||
        skills.other?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Technical Skills" colors={colors} />
            <div className="space-y-2 pl-3">
                {skills.technical && skills.technical.length > 0 && (
                    <div className="text-sm">
                        <span className="font-bold" style={{ color: colors.primary }}>Languages: </span>
                        <span className="text-slate-700">{skills.technical.join(', ')}</span>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div className="text-sm">
                        <span className="font-bold" style={{ color: colors.primary }}>Frameworks: </span>
                        <span className="text-slate-700">{skills.frameworks.join(', ')}</span>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div className="text-sm">
                        <span className="font-bold" style={{ color: colors.primary }}>Tools: </span>
                        <span className="text-slate-700">{skills.tools.join(', ')}</span>
                    </div>
                )}
                {skills.other && skills.other.length > 0 && (
                    <div className="text-sm">
                        <span className="font-bold" style={{ color: colors.primary }}>Other: </span>
                        <span className="text-slate-700">{skills.other.join(', ')}</span>
                    </div>
                )}
            </div>
        </section>
    );
}
