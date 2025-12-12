import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="EDUCATION" />
            <div className="space-y-3">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="font-bold text-black">{edu.degree}</div>
                        <div className="text-sm text-black">{edu.field}</div>
                        <div className="text-sm text-black">{edu.institution}</div>
                        <div className="text-sm text-black">{edu.location}</div>
                        <div className="text-sm text-black">
                            {edu.startDate} to {edu.endDate || 'Present'}
                        </div>
                        {edu.gpa && (
                            <div className="text-sm text-black">GPA: {edu.gpa}</div>
                        )}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="ml-6 mt-1 space-y-1">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="text-sm text-black flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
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
