import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Education" colors={colors} />
            <div className="space-y-3 pl-3">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                            <div>
                                <h3 className="font-bold" style={{ color: colors.primary }}>{edu.degree} in {edu.field}</h3>
                                <div className="text-sm text-slate-700">{edu.institution} | {edu.location}</div>
                            </div>
                            <div className="text-sm text-slate-600 font-normal">
                                {edu.startDate} – {edu.endDate || 'Present'}
                            </div>
                        </div>
                        {edu.gpa && (
                            <div className="text-sm text-slate-700 mt-1">GPA: {edu.gpa}</div>
                        )}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="ml-5 mt-1 space-y-1">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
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
