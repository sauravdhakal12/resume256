import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Quote } from 'lucide-react';
import { useAnimation } from '@/lib/animations/animation-context';

interface SummarySectionProps extends ImpactProps {
    summary: string;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    const { getAnimationProps } = useAnimation();
    const sectionAnim = getAnimationProps('section');

    return (
        <section className={`mb-8 ${sectionAnim.className}`} style={sectionAnim.style}>
            <SectionHeading title="Professional Summary" colors={colors} />
            <div className="relative pl-8">
                <Quote
                    className="absolute left-0 top-0 opacity-20 transform -translate-y-1/2"
                    size={24}
                    style={{ color: colors.primary }}
                />
                <p className="text-gray-700 leading-relaxed text-lg">
                    {summary}
                </p>
            </div>
        </section>
    );
}
