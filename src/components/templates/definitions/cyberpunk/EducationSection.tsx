import { Education } from '@/lib/types';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="bg-slate-900 border-l-4 p-7"
            style={{
                borderColor: colors.accent1,
                boxShadow: `0 10px 15px ${colors.accent1}1A, 0 4px 6px ${colors.accent1}0D`,
                filter: `drop-shadow(0 4px 8px ${colors.accent1}14)`,
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}>
            <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
                style={{ color: colors.accent1Dark }}>
                <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> EDUCATION.LOG
            </h2>
            <div className="space-y-5">
                {education.map((edu) => (
                    <div key={edu.id} className="border-l-2 pl-6" style={{ borderColor: `${colors.accent2}80` }}>
                        <h3 className="text-base font-bold leading-tight font-mono" style={{ color: colors.primaryLighter }}>
                            &gt; {edu.degree}{edu.field && ` in ${edu.field}`}
                        </h3>
                        <p className="font-bold mt-1 font-mono text-sm" style={{ color: colors.accent2Dark }}>[{edu.institution}]</p>
                        <div className="text-sm text-slate-400 mt-1 font-mono">
                            {edu.startDate} → {edu.endDate}
                            {edu.location && ` | ${edu.location}`}
                        </div>
                        {edu.gpa && <p className="text-sm mt-1 font-mono" style={{ color: colors.primaryLight }}>GPA: {edu.gpa}</p>}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="mt-3 space-y-1 text-sm text-slate-300 leading-relaxed">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-2 font-mono leading-relaxed" style={{ color: colors.primary }}>+</span>
                                        <span className="flex-1">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
