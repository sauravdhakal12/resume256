import { Skills } from '@/lib/types';

interface SkillsSectionProps {
    skills: Skills;
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills = skills.technical?.length || skills.languages?.length || skills.frameworks?.length || skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent2 }}>
            <div className="mb-5 font-bold" style={{ color: colors.accent2Dark || colors.accent2 }}>
                <span className="text-slate-500">$</span> ls -la ./skills/
            </div>
            <div className="ml-4 space-y-4 text-sm">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x technical/</div>
                        <div className="ml-4 flex flex-wrap gap-2.5">
                            {skills.technical.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                                    style={{
                                        backgroundColor: colors.skillBadge1Bg,
                                        color: colors.skillBadge1Text,
                                        borderColor: colors.skillBadge1Border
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
                        <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x languages/</div>
                        <div className="ml-4 flex flex-wrap gap-2.5">
                            {skills.languages.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                                    style={{
                                        backgroundColor: colors.skillBadge2Bg,
                                        color: colors.skillBadge2Text,
                                        borderColor: colors.skillBadge2Border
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
                        <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x frameworks/</div>
                        <div className="ml-4 flex flex-wrap gap-2.5">
                            {skills.frameworks.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                                    style={{
                                        backgroundColor: colors.skillBadge3Bg,
                                        color: colors.skillBadge3Text,
                                        borderColor: colors.skillBadge3Border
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
                        <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x tools/</div>
                        <div className="ml-4 flex flex-wrap gap-2.5">
                            {skills.tools.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                                    style={{
                                        backgroundColor: colors.skillBadge4Bg,
                                        color: colors.skillBadge4Text,
                                        borderColor: colors.skillBadge4Border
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
