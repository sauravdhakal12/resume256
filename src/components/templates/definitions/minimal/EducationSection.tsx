import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-10 pb-8 border-b border-slate-200">
            <SectionHeading title="Education" />
            <div className="space-y-5">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                            <h3 className="text-lg font-bold text-slate-900">
                                {edu.degree}
                                {edu.field && ` in ${edu.field}`}
                            </h3>
                            <span className="text-sm text-slate-500 font-normal whitespace-nowrap ml-4">
                                {edu.startDate} — {edu.endDate}
                            </span>
                        </div>
                        <p className="text-slate-600 font-normal mt-1">{edu.institution}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
