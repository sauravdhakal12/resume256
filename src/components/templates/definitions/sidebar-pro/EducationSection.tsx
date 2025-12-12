import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';
import { SidebarProColors } from './types';

interface EducationSectionProps {
    education: Education[];
    colors: SidebarProColors;
}

/**
 * Education section for sidebar
 */
export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Education" colors={colors} />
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
        <div className="text-sm">
            <div className="font-bold text-slate-900">{edu.institution}</div>
            <div className="text-slate-700 mt-1">{edu.degree}</div>
            <div className="text-slate-600 text-xs mt-1">{edu.field}</div>
            <div className="text-slate-500 text-xs mt-1">
                {edu.startDate} - {edu.endDate || 'Present'}
            </div>
            {edu.gpa && (
                <div className="text-slate-600 text-xs mt-1">GPA: {edu.gpa}</div>
            )}
        </div>
    );
}
