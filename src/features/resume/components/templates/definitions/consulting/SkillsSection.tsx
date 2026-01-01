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
            <h2 className="text-base font-bold mb-4 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                Core Skills
            </h2>
            <div className="grid grid-cols-2 gap-4">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Technical</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.technical.map((skill, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Languages</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.languages.map((skill, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Frameworks</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.frameworks.map((skill, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Tools</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.tools.map((skill, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
