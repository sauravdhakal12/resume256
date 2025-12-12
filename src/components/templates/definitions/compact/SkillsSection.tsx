import { ResumeContent } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
    const hasSkills =
        skills.technical?.length ||
        skills.languages?.length ||
        skills.frameworks?.length ||
        skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section>
            <SectionHeading title="Skills" />
            <div className="space-y-2.5">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1.5">Technical</h3>
                        <p className="text-slate-700 text-xs leading-relaxed">{skills.technical.join(', ')}</p>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1.5">Languages</h3>
                        <p className="text-slate-700 text-xs leading-relaxed">{skills.languages.join(', ')}</p>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1.5">Frameworks</h3>
                        <p className="text-slate-700 text-xs leading-relaxed">{skills.frameworks.join(', ')}</p>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1.5">Tools</h3>
                        <p className="text-slate-700 text-xs leading-relaxed">{skills.tools.join(', ')}</p>
                    </div>
                )}
            </div>
        </section>
    );
}
