import { Education } from '@/lib/types';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="bg-slate-900 border-2 rounded-xl p-7 shadow-lg" style={{ borderColor: colors.borderColor }}>
            <div className="mb-5 font-bold" style={{ color: colors.accentText }}>
                <span className="text-slate-500">$</span> cat education.json
            </div>
            <div className="ml-4 space-y-5">
                {education.map((edu, idx) => (
                    <div key={edu.id} className="text-sm leading-relaxed">
                        <div className="text-slate-500 font-bold">{'{'}</div>
                        <div className="ml-4">
                            <div>
                                <span className="font-bold" style={{ color: colors.accent1 }}>{"\"degree\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.degree}{edu.field && ` in ${edu.field}`}{"\""}</span>,
                            </div>
                            <div>
                                <span className="font-bold" style={{ color: colors.accent1 }}>{"\"institution\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.institution}{"\""}</span>,
                            </div>
                            <div>
                                <span className="font-bold" style={{ color: colors.accent1 }}>{"\"period\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.startDate} - {edu.endDate}{"\""}</span>
                                {(edu.location || edu.gpa) && ','}
                            </div>
                            {edu.location && (
                                <div>
                                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"location\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.location}{"\""}</span>
                                    {edu.gpa && ','}
                                </div>
                            )}
                            {edu.gpa && (
                                <div>
                                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"gpa\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.gpa}{"\""}</span>
                                </div>
                            )}
                            {edu.achievements && edu.achievements.length > 0 && (
                                <div>
                                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"achievements\""}</span>: [
                                    <div className="ml-4">
                                        {edu.achievements.map((achievement, i) => (
                                            <div key={i}>
                                                <span style={{ color: colors.primaryLight }}>{"\""}{achievement}{"\""}</span>
                                                {i < edu.achievements!.length - 1 && ','}
                                            </div>
                                        ))}
                                    </div>
                                    ]
                                </div>
                            )}
                        </div>
                        <div className="text-slate-500 font-bold">{'}'}{idx < education.length - 1 && ','}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
