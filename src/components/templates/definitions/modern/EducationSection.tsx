import { Education } from '@/lib/types';

interface EducationSectionProps {
    education: Education[];
    colors: any;
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
            style={{
                borderColor: colors.primary,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Education
            </h2>
            <div className="space-y-5">
                {education.map((edu) => (
                    <div key={edu.id} className="border-l-[3px] pl-5" style={{ borderColor: colors.primaryLighter }}>
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 leading-tight">
                                    {edu.degree}
                                    {edu.field && ` in ${edu.field}`}
                                </h3>
                                <p className="font-bold mt-1" style={{ color: colors.primaryDark }}>{edu.institution}</p>
                            </div>
                            <div className="text-right text-sm text-slate-600 ml-4">
                                <p className="font-normal whitespace-nowrap">{edu.startDate} - {edu.endDate}</p>
                                {edu.location && <p className="mt-0.5">{edu.location}</p>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
