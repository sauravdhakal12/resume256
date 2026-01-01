import { ResumeContent } from '@/lib/types';

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    return (
        <section className="mb-6">
            <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
                Technical Skills
            </h2>
            <div className="space-y-3">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Programming Languages</div>
                        <div className="flex flex-wrap gap-1.5">
                            {skills.technical.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                                    style={{ backgroundColor: colors.primaryDark }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Frameworks & Libraries</div>
                        <div className="flex flex-wrap gap-1.5">
                            {skills.frameworks.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                                    style={{ backgroundColor: colors.primary }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Tools & Platforms</div>
                        <div className="flex flex-wrap gap-1.5">
                            {skills.tools.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                                    style={{ backgroundColor: colors.primaryLight }}
                                >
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
