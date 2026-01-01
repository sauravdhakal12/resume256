import { Education } from '@/lib/types';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section
            className="bg-white p-6 rounded-2xl shadow-md border-l-4"
            style={{
                borderColor: colors.accent3,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}
        >
            <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent3Dark }}>Education</h2>
            <div className="space-y-4">
                {education.map((edu) => (
                    <div key={edu.id} className="border-l-4 pl-4" style={{ borderColor: colors.accent3 }}>
                        <h3 className="text-lg font-bold text-gray-900">
                            {edu.degree}
                            {edu.field && ` in ${edu.field}`}
                        </h3>
                        <p className="font-bold" style={{ color: colors.accent3 }}>{edu.institution}</p>
                        <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                            <span>{edu.startDate} - {edu.endDate}</span>
                            {edu.location && <span>• {edu.location}</span>}
                            {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                        </div>
                        {edu.achievements && edu.achievements.length > 0 && (
                            <ul className="text-sm text-gray-800 mt-2 ml-4">
                                {edu.achievements.map((achievement, idx) => (
                                    <li key={idx} className="flex items-start leading-relaxed">
                                        <span className="mr-2 flex-shrink-0 leading-relaxed text-gray-500">•</span>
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
