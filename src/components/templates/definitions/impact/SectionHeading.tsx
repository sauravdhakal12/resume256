import React from 'react';
import { ImpactProps } from './types';

interface SectionHeadingProps extends ImpactProps {
    title: string;
    className?: string;
    showDivider?: boolean;
}

export default function SectionHeading({ title, colors, className = '', showDivider = true }: SectionHeadingProps) {
    return (
        <div className={`mb-6 ${className}`}>
            <h2
                className="text-2xl font-bold uppercase tracking-wider mb-2 flex items-center gap-3"
                style={{ color: colors.sectionHeaderText }}
            >
                <span
                    className="w-1.5 h-6 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                />
                {title}
            </h2>
            {showDivider && (
                <div
                    className="h-0.5 w-full opacity-30"
                    style={{
                        background: `linear-gradient(to right, ${colors.primary}, transparent)`
                    }}
                />
            )}
        </div>
    );
}
