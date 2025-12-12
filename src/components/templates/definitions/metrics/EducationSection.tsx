import { Education } from '@/lib/types';
import { highlightMetrics } from './utils';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
                Education
            </h2>
            <div className="space-y-3">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                            <div>
                                <span className="font-bold" style={{ color: colors.primary }}>{edu.degree} in {edu.field}</span>
                                <span className="text-sm text-slate-700 ml-2">• {edu.institution}</span>
                            </div>
                            <div className="text-sm text-slate-600 font-bold">
                                {edu.startDate} – {edu.endDate || 'Present'}
                            </div>
                        </div>
                        {edu.gpa && (
                            <div className="text-sm text-slate-700 mt-1">
                                GPA: <span className="font-bold" style={{ color: colors.primary }}>{edu.gpa}</span>
                            </div>
                        )}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="list-none mt-2 space-y-1 ml-4">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                                        <span className="flex-1">{highlightMetrics(achievement, colors)}</span>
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
