import React from 'react';
import { ImpactProps } from './types';
import SectionHeading from './SectionHeading';
import { Project } from '@/lib/types';
import { Github, ExternalLink } from 'lucide-react';
import { AnimatedLink } from '@/components/ui/animations';
import { useAnimation } from '@/lib/animations/animation-context';

interface ProjectsSectionProps extends ImpactProps {
    projects: Project[];
}

export default function ProjectsSection({ projects, colors }: ProjectsSectionProps) {
    const { enabled, getAnimationProps } = useAnimation();
    const sectionAnim = getAnimationProps('section');

    if (!projects || projects.length === 0) return null;

    return (
        <section className={`mb-8 ${sectionAnim.className}`} style={sectionAnim.style}>
            <SectionHeading title="Key Projects" colors={colors} />
            <div className="grid grid-cols-1 gap-6">
                {projects.map((project, index) => {
                    const animProps = getAnimationProps('item', { index });
                    return (
                        <div
                            key={project.id}
                            className={`p-5 rounded-lg hover:shadow-md transition-shadow duration-200 bg-gray-50/50 ${animProps.className}`}
                            style={animProps.style}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                                <div className="flex gap-2">
                                    {project.github && (
                                        <AnimatedLink
                                            href={project.github}
                                            external
                                            enabled={enabled}
                                            className="text-gray-400 hover:text-gray-900"
                                            hoverColor={colors.primary}
                                        >
                                            <Github size={16} />
                                        </AnimatedLink>
                                    )}
                                    {project.link && (
                                        <AnimatedLink
                                            href={project.link}
                                            external
                                            enabled={enabled}
                                            className="text-gray-400 hover:text-gray-900"
                                            hoverColor={colors.primary}
                                        >
                                            <ExternalLink size={16} />
                                        </AnimatedLink>
                                    )}
                                </div>
                            </div>

                            <p className="text-gray-700 mb-3 text-sm">{project.description}</p>

                            {(project.highlights && project.highlights.length > 0) && (
                                <ul className="list-disc list-inside text-sm text-gray-600 mb-3 space-y-1">
                                    {project.highlights.map((highlight, i) => (
                                        <li key={i}>{highlight}</li>
                                    ))}
                                </ul>
                            )}

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700 font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
