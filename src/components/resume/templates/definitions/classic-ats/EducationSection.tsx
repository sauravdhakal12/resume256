import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

/**
 * Education section with double-dash dates
 */
export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Education" />
            <div className="space-y-3 mt-3">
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
            <div className="flex justify-between items-baseline">
                <div>
                    <span className="font-bold text-black">{edu.institution}</span>
                    <span className="ml-4 text-black">{edu.location}</span>
                </div>
                <div className="text-sm italic text-black">
                    {edu.startDate} -- {edu.endDate || 'Present'}
                </div>
            </div>
            <div className="flex justify-between items-baseline text-sm">
                <span className="italic text-black">{edu.degree} in {edu.field}</span>
                {edu.gpa && <span className="italic text-black">GPA: {edu.gpa}</span>}
            </div>
        </div>
    );
}
