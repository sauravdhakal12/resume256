import { Skills } from '@/lib/types';

interface SkillsSectionProps {
    skills: Skills;
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills = skills.technical?.length || skills.languages?.length || skills.frameworks?.length || skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
            style={{
                borderColor: colors.accent2,
                boxShadow: `0 10px 15px ${colors.accent2}1A, 0 4px 6px ${colors.accent2}0D`,
                filter: `drop-shadow(0 4px 8px ${colors.accent2}14)`,
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}>
            <h2 className="text-xl font-bold mb-5 uppercase tracking-wider font-mono flex items-center"
                style={{ color: colors.accent2Dark }}>
                <span className="mr-3" style={{ color: colors.primary }}>{'//'}</span> TECH.STACK
            </h2>
            <div className="space-y-5">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge1Text }}>&gt; CORE_TECH:</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.technical.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                                    style={{
                                        backgroundColor: colors.skillBadge1Bg,
                                        color: colors.skillBadge1Text,
                                        borderColor: colors.skillBadge1Border,
                                        boxShadow: `0 1px 2px ${colors.skillBadge1Border}10`,
                                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge1Border}10)`
                                    }}>
                                    [{skill}]
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.languages && skills.languages.length > 0 && (
                    <div>
                        <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge2Text }}>&gt; LANGUAGES:</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.languages.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                                    style={{
                                        backgroundColor: colors.skillBadge2Bg,
                                        color: colors.skillBadge2Text,
                                        borderColor: colors.skillBadge2Border,
                                        boxShadow: `0 1px 2px ${colors.skillBadge2Border}10`,
                                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge2Border}10)`
                                    }}>
                                    [{skill}]
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.frameworks && skills.frameworks.length > 0 && (
                    <div>
                        <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge3Text }}>&gt; FRAMEWORKS:</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.frameworks.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                                    style={{
                                        backgroundColor: colors.skillBadge3Bg,
                                        color: colors.skillBadge3Text,
                                        borderColor: colors.skillBadge3Border,
                                        boxShadow: `0 1px 2px ${colors.skillBadge3Border}10`,
                                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge3Border}10)`
                                    }}>
                                    [{skill}]
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {skills.tools && skills.tools.length > 0 && (
                    <div>
                        <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge4Text }}>&gt; TOOLS:</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.tools.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                                    style={{
                                        backgroundColor: colors.skillBadge4Bg,
                                        color: colors.skillBadge4Text,
                                        borderColor: colors.skillBadge4Border,
                                        boxShadow: `0 1px 2px ${colors.skillBadge4Border}10`,
                                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge4Border}10)`
                                    }}>
                                    [{skill}]
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
