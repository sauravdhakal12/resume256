'use client';

import { getColorScheme } from '@/features/resume/schemes/resume-colors';
import { AnimationProvider } from '@/lib/animations/animation-context';
import { TemplateProps } from '../types';
import {
    Header,
    SummarySection,
    SkillsSection,
    ExperienceSection,
    EducationSection,
    ProjectsSection,
} from './impact';

/**
 * Impact Resume Template
 * 
 * High-impact design for hiring managers with strong hierarchy and modern typography.
 */
export default function ImpactTemplate({ content, colorScheme, animationEnabled = true }: TemplateProps) {
    const colors = getColorScheme('impact', colorScheme);

    return (
        <AnimationProvider enabled={animationEnabled}>
            <div className="max-w-4xl mx-auto bg-white min-h-[29.7cm] shadow-2xl relative overflow-hidden" id="resume-content">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" style={{ '--primary': colors.primary, '--primary-dark': colors.primaryDark } as React.CSSProperties}></div>

                <div className="p-12 space-y-8">
                    <Header contact={content.contact} colors={colors} />

                    {content.summary && (
                        <SummarySection summary={content.summary} colors={colors} />
                    )}

                    <div className="space-y-8">
                        <ExperienceSection experience={content.experience} colors={colors} />
                        <ProjectsSection projects={content.projects} colors={colors} />
                    </div>

                    <div className="mt-8 space-y-8">
                        <SkillsSection skills={content.skills} colors={colors} />
                        <EducationSection education={content.education} colors={colors} />
                    </div>
                </div>
            </div>
        </AnimationProvider>
    );
}
