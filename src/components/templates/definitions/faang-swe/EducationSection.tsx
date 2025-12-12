import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Education" />
            <div className="space-y-3">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                            <span className="text-sm text-slate-600">
                                {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                            </span>
                        </div>
                        <p className="text-slate-700">{edu.institution}</p>
                        {edu.field && <p className="text-sm text-slate-600">{edu.field}</p>}
                        {edu.gpa && <p className="text-sm text-slate-600">GPA: {edu.gpa}</p>}
                    </div>
                ))}
            </div>
        </section>
    );
}
