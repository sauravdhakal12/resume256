import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Education & Credentials" colors={colors} />
            <div className="space-y-4">
                {education.map((edu) => (
                    <div key={edu.id} className="border-l-4 pl-5" style={{ borderColor: colors.primaryLight }}>
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-base font-bold" style={{ color: colors.primary }}>
                                    {edu.degree}{edu.field && ` in ${edu.field}`}
                                </h3>
                                <p className="text-slate-800 font-bold">{edu.institution}</p>
                            </div>
                            <div className="text-right text-sm text-slate-700 font-bold ml-4">
                                <p className="whitespace-nowrap">
                                    {edu.startDate} – {edu.endDate}
                                </p>
                                {edu.location && <p className="mt-0.5 text-xs">{edu.location}</p>}
                            </div>
                        </div>
                        {edu.gpa && <p className="text-slate-700 text-sm mt-1 font-bold">GPA: {edu.gpa}</p>}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="mt-2 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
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
