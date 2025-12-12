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
        <section className="mb-6">
            <SectionHeading title="Skills" />
            <div className="grid grid-cols-2 gap-4">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm">Technical</h3>
                        <p className="text-sm text-slate-700">{skills.technical.join(', ')}</p>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm">Languages</h3>
                        <p className="text-sm text-slate-700">{skills.languages.join(', ')}</p>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm">Frameworks</h3>
                        <p className="text-sm text-slate-700">{skills.frameworks.join(', ')}</p>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm">Tools</h3>
                        <p className="text-sm text-slate-700">{skills.tools.join(', ')}</p>
                    </div>
                )}
            </div>
        </section>
    );
}
