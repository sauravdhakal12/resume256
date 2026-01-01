import { Skills } from '@/lib/types';

interface SkillsSectionProps {
    skills: Skills;
    colors: any;
}

export default function SkillsSection({ skills, colors }: SkillsSectionProps) {
    const hasSkills = skills.technical?.length || skills.languages?.length || skills.frameworks?.length || skills.tools?.length;

    if (!hasSkills) return null;

    return (
        <section
            className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
            style={{
                borderColor: colors.accent2,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}
        >
            <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent2Dark }}>Skills &amp; Expertise</h2>
            <div className="space-y-4">
                {skills.technical && skills.technical.length > 0 && (
                    <div>
                        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Technical</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.technical.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 rounded-full text-sm font-normal"
                                    style={{
                                        backgroundColor: colors.skillBadge1Bg,
                                        color: colors.skillBadge1Text,
                                        borderColor: colors.skillBadge1Border,
                                        borderWidth: '1px',
                                        borderStyle: 'solid',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                                        filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))',
                                        WebkitPrintColorAdjust: 'exact'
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
                        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Languages</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.languages.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 rounded-full text-sm font-normal"
                                    style={{
                                        backgroundColor: colors.skillBadge2Bg,
                                        color: colors.skillBadge2Text,
                                        borderColor: colors.skillBadge2Border,
                                        borderWidth: '1px',
                                        borderStyle: 'solid',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                        WebkitPrintColorAdjust: 'exact'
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
                        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Frameworks</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.frameworks.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 rounded-full text-sm font-normal"
                                    style={{
                                        backgroundColor: colors.skillBadge3Bg,
                                        color: colors.skillBadge3Text,
                                        borderColor: colors.skillBadge3Border,
                                        borderWidth: '1px',
                                        borderStyle: 'solid',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                        WebkitPrintColorAdjust: 'exact'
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
                        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Tools</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.tools.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 rounded-full text-sm font-normal"
                                    style={{
                                        backgroundColor: colors.skillBadge4Bg,
                                        color: colors.skillBadge4Text,
                                        borderColor: colors.skillBadge4Border,
                                        borderWidth: '1px',
                                        borderStyle: 'solid',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                        WebkitPrintColorAdjust: 'exact'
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
