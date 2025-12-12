'use client';

import { useAnimation } from '@/lib/animations/animation-context';
import { ProfessionalColors } from './types';

interface SectionHeadingProps {
  title: string;
  colors: ProfessionalColors;
}

/**
 * Section heading with colored bar indicator
 */
export default function SectionHeading({ title, colors }: SectionHeadingProps) {
  const { getAnimationProps } = useAnimation();
  const barAnim = getAnimationProps('accent');

  return (
    <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
      <span 
        className={`inline-block w-1.5 h-5 mr-3 ${barAnim.className}`}
        style={{ 
          backgroundColor: colors.primary, 
          ...barAnim.style 
        }}
      />
      {title}
    </h2>
  );
}
