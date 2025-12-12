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
        <section className="mb-10 pb-8 border-b border-slate-200">
            <SectionHeading title="Skills" />
            <div className="space-y-3 text-sm">
                {skills.technical && skills.technical.length > 0 && (
                    <p className="text-slate-700 leading-relaxed">
                        <span className="font-bold text-slate-900">Technical:</span>{' '}
                        {skills.technical.join(' • ')}
                    </p>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <p className="text-slate-700 leading-relaxed">
                        <span className="font-bold text-slate-900">Languages:</span>{' '}
                        {skills.languages.join(' • ')}
                    </p>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <p className="text-slate-700 leading-relaxed">
                        <span className="font-bold text-slate-900">Frameworks:</span>{' '}
                        {skills.frameworks.join(' • ')}
                    </p>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <p className="text-slate-700 leading-relaxed">
                        <span className="font-bold text-slate-900">Tools:</span>{' '}
                        {skills.tools.join(' • ')}
                    </p>
                )}
            </div>
        </section>
    );
}
