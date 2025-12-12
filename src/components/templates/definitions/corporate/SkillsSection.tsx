import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.languages?.length ||
        skills.frameworks?.length ||
        skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="mb-8">
            <SectionHeading title="Core Competencies" colors={colors} />
            <div className="space-y-4">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Technical Expertise</h3>
                        <p className="text-slate-700 leading-relaxed">{skills.technical.join(' • ')}</p>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Programming Languages</h3>
                        <p className="text-slate-700 leading-relaxed">{skills.languages.join(' • ')}</p>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Frameworks & Technologies</h3>
                        <p className="text-slate-700 leading-relaxed">{skills.frameworks.join(' • ')}</p>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Tools & Platforms</h3>
                        <p className="text-slate-700 leading-relaxed">{skills.tools.join(' • ')}</p>
                    </div>
                )}
            </div>
        </section>
    );
}
