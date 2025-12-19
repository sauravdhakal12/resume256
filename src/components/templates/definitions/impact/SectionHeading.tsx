import React from 'react';
import { ImpactProps } from './types';
import { useAnimation } from '@/lib/animations/animation-context';

interface SectionHeadingProps extends ImpactProps {
    title: string;
    className?: string;
    showDivider?: boolean;
}

export default function SectionHeading({ title, colors, className = '', showDivider = true }: SectionHeadingProps) {
    const { getAnimationProps } = useAnimation();
    const accentAnim = getAnimationProps('accent');
    const borderAnim = getAnimationProps('border');

    return (
        <div className={`mb-6 ${className}`}>
            <h2
                className="text-2xl font-bold uppercase tracking-wider mb-2 flex items-center gap-3"
                style={{ color: colors.sectionHeaderText }}
            >
                <span
                    className={`w-1.5 h-6 rounded-full ${accentAnim.className}`}
                    style={{ backgroundColor: colors.primary, ...accentAnim.style }}
                />
                {title}
            </h2>
            {showDivider && (
                <div
                    className={`h-0.5 w-full opacity-30 ${borderAnim.className}`}
                    style={{
                        background: `linear-gradient(to right, ${colors.primary}, transparent)`,
                        ...borderAnim.style
                    }}
                />
            )}
        </div>
    );
}
