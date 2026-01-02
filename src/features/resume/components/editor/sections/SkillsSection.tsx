import { ResumeContent } from '@/lib/types';
import SkillInput from '../form-controls/SkillInput';

type SkillCategory = keyof ResumeContent['skills'];

interface SkillsSectionProps {
    skills: ResumeContent['skills'];
    onAdd: (category: SkillCategory, skill: string) => void;
    onRemove: (category: SkillCategory, index: number) => void;
}

export default function SkillsSection({ skills, onAdd, onRemove }: SkillsSectionProps) {
    return (
        <section id="skills" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">Skills</h3>
            </div>
            <div className="space-y-5">
                <SkillInput
                    label="Technical Skills"
                    placeholder="Type a skill and press Enter (e.g., System Design)"
                    skills={skills.technical || []}
                    onAdd={(skill) => onAdd('technical', skill)}
                    onRemove={(index) => onRemove('technical', index)}
                    colorClass="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-600"
                    showHelp={true}
                />
                <SkillInput
                    label="Programming Languages"
                    placeholder="Type a language and press Enter (e.g., JavaScript)"
                    skills={skills.languages || []}
                    onAdd={(skill) => onAdd('languages', skill)}
                    onRemove={(index) => onRemove('languages', index)}
                    colorClass="bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-300 dark:border-green-600"
                />
                <SkillInput
                    label="Frameworks & Libraries"
                    placeholder="Type a framework and press Enter (e.g., React)"
                    skills={skills.frameworks || []}
                    onAdd={(skill) => onAdd('frameworks', skill)}
                    onRemove={(index) => onRemove('frameworks', index)}
                    colorClass="bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-600"
                />
                <SkillInput
                    label="Tools & Technologies"
                    placeholder="Type a tool and press Enter (e.g., Docker)"
                    skills={skills.tools || []}
                    onAdd={(skill) => onAdd('tools', skill)}
                    onRemove={(index) => onRemove('tools', index)}
                    colorClass="bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-600"
                />
            </div>
        </section>
    );
}
