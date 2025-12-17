import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Education } from '@/lib/types';
import { Calendar, MapPin } from 'lucide-react';

interface EducationSectionProps extends ImpactProps {
    education: Education[];
}

export default function EducationSection({ education, colors }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section>
            <SectionHeading title="Education" colors={colors} />
            <div className="space-y-6">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                        <p className="text-sm font-medium" style={{ color: colors.primary }}>
                            {edu.degree} {edu.field && `in ${edu.field} `}
                        </p>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>{edu.startDate} – {edu.endDate || 'Present'}</span>
                            {edu.location && <span>{edu.location}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
