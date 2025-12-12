import { Skills } from '@/lib/types';

interface SkillsSectionProps {
    skills: Skills;
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills = skills.technical?.length || skills.languages?.length || skills.frameworks?.length || skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
            style={{
                borderColor: colors.primaryLight,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Skills &amp; Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Technical Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.technical.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                                    style={{
                                        backgroundColor: colors.badgeBg,
                                        color: colors.badgeText,
                                        borderColor: colors.badgeBorder
                                    }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Languages</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.languages.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                                    style={{
                                        backgroundColor: colors.badgeBg,
                                        color: colors.badgeText,
                                        borderColor: colors.badgeBorder
                                    }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Frameworks</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.frameworks.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                                    style={{
                                        backgroundColor: colors.badgeBg,
                                        color: colors.badgeText,
                                        borderColor: colors.badgeBorder
                                    }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Tools</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.tools.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                                    style={{
                                        backgroundColor: colors.badgeBg,
                                        color: colors.badgeText,
                                        borderColor: colors.badgeBorder
                                    }}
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
