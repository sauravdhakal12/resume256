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
        <section>
            <SectionHeading title="Technical Skills" colors={colors} />
            <div className="space-y-3" style={{ fontFamily: 'serif' }}>
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <span className="font-bold text-slate-900 text-sm">Technical Expertise: </span>
                        <span className="text-slate-700 text-sm">{skills.technical.join(', ')}</span>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <span className="font-bold text-slate-900 text-sm">Programming Languages: </span>
                        <span className="text-slate-700 text-sm">{skills.languages.join(', ')}</span>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <span className="font-bold text-slate-900 text-sm">Frameworks & Libraries: </span>
                        <span className="text-slate-700 text-sm">{skills.frameworks.join(', ')}</span>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <span className="font-bold text-slate-900 text-sm">Tools & Platforms: </span>
                        <span className="text-slate-700 text-sm">{skills.tools.join(', ')}</span>
                    </div>
                )}
            </div>
        </section>
    );
}
