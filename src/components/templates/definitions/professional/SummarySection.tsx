'use client';

import { useAnimation } from '@/lib/animations/animation-context';
import SectionHeading from './SectionHeading';
import { ProfessionalColors } from './types';

interface SummarySectionProps {
  summary: string;
  colors: ProfessionalColors;
}

/**
 * Professional summary section
 */
export default function SummarySection({ summary, colors }: SummarySectionProps) {
  const { getAnimationProps } = useAnimation();
  const sectionAnim = getAnimationProps('section', { delay: 'summary' });

  return (
    <section 
      className={`mb-8 ${sectionAnim.className}`}
      style={sectionAnim.style}
    >
      <SectionHeading title="Professional Summary" colors={colors} />
      <p className="text-slate-700 leading-relaxed text-[15px]">{summary}</p>
    </section>
  );
}
