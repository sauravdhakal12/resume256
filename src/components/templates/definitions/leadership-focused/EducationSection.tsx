import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

/**
 * Education section
 */
export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Education" />
            <div className="space-y-4">
                {education.map((edu) => (
                    <EducationItem key={edu.id} education={edu} />
                ))}
            </div>
        </section>
    );
}

interface EducationItemProps {
    education: Education;
}

function EducationItem({ education: edu }: EducationItemProps) {
    return (
        <div>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-700">{edu.institution}</p>
                </div>
                <div className="text-right text-sm text-slate-600">
                    {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                </div>
            </div>
            {edu.field && <p className="text-sm text-slate-600">{edu.field}</p>}
            {edu.gpa && <p className="text-sm text-slate-600">GPA: {edu.gpa}</p>}
        </div>
    );
}
