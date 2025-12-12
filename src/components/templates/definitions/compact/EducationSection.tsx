import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Education" />
            <div className="space-y-3.5">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <h3 className="font-bold text-slate-900 text-xs leading-tight">
                            {edu.degree}
                            {edu.field && ` in ${edu.field}`}
                        </h3>
                        <p className="text-slate-700 text-xs font-bold mt-0.5">{edu.institution}</p>
                        <p className="text-slate-600 text-xs font-normal mt-0.5">
                            {edu.startDate} - {edu.endDate}
                        </p>
                        {edu.gpa && <p className="text-slate-600 text-xs font-normal mt-0.5">GPA: {edu.gpa}</p>}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="mt-1.5 space-y-1 text-xs text-slate-700 leading-relaxed">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx}>• {achievement}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
