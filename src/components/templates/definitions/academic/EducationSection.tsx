import { Education } from '@/lib/types';
import SectionHeading from './SectionHeading';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="mb-8">
            <SectionHeading title="Education" colors={colors} />
            <div className="space-y-5">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-start mb-1">
                            <div>
                                <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>
                                    {edu.degree}{edu.field && ` in ${edu.field}`}
                                </h3>
                                <p className="text-slate-800 italic" style={{ fontFamily: 'serif' }}>{edu.institution}</p>
                            </div>
                            <div className="text-right text-sm text-slate-700 ml-4" style={{ fontFamily: 'serif' }}>
                                <p className="whitespace-nowrap">
                                    {edu.startDate} – {edu.endDate}
                                </p>
                                {edu.location && <p className="mt-0.5 italic">{edu.location}</p>}
                            </div>
                        </div>
                        {edu.gpa && <p className="text-slate-700 text-sm" style={{ fontFamily: 'serif' }}>GPA: {edu.gpa}</p>}
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="mt-2 space-y-1 text-sm text-slate-700 leading-relaxed ml-6" style={{ fontFamily: 'serif' }}>
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="flex items-start">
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
