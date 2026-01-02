import { Project } from '@/lib/types';
import { Input, Textarea } from '@/components/ui';
import BulletPointEditor from '../form-controls/BulletPointEditor';
import SkillInput from '../form-controls/SkillInput';

interface ProjectsSectionProps {
    projects: Project[];
    onAdd: () => void;
    onUpdate: <K extends keyof Project>(index: number, field: K, value: Project[K]) => void;
    onRemove: (index: number) => void;
    onUpdateHighlights: (projIndex: number, highlights: string[]) => void;
    onAddTechnology: (projIndex: number, technology: string) => void;
    onRemoveTechnology: (projIndex: number, techIndex: number) => void;
}

export default function ProjectsSection({
    projects,
    onAdd,
    onUpdate,
    onRemove,
    onUpdateHighlights,
    onAddTechnology,
    onRemoveTechnology,
}: ProjectsSectionProps) {
    return (
        <section id="projects" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Projects</h3>
                </div>
                <button
                    type="button"
                    onClick={onAdd}
                    className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
                    aria-label="Add Project"
                    title="Add Project"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
            {projects.map((project, index) => (
                <div
                    key={project.id}
                    id={`project-${project.id}`}
                    className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
                >
                    <div className="grid grid-cols-1 gap-4 mb-4">
                        <Input
                            type="text"
                            placeholder="Project Name *"
                            value={project.name}
                            onChange={(e) => onUpdate(index, 'name', e.target.value)}
                            fullWidth
                            required
                        />
                        <Textarea
                            placeholder="Project Description"
                            value={project.description}
                            onChange={(e) => onUpdate(index, 'description', e.target.value)}
                            rows={3}
                            fullWidth
                        />
                        <div>
                            <SkillInput
                                label="Technologies Used"
                                placeholder="Type a technology and press Enter (e.g., React)"
                                skills={project.technologies || []}
                                onAdd={(tech) => onAddTechnology(index, tech)}
                                onRemove={(techIndex) => onRemoveTechnology(index, techIndex)}
                                colorClass="bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-600"
                            />
                        </div>
                        <div>
                            <BulletPointEditor
                                label="Key Highlights & Impact"
                                placeholder="Add key features, results, or impact of this project..."
                                bullets={project.highlights || []}
                                onChange={(highlights) => onUpdateHighlights(index, highlights)}
                                maxBullets={5}
                            />
                        </div>
                        <Input
                            type="url"
                            placeholder="Project Link (optional)"
                            value={project.link}
                            onChange={(e) => onUpdate(index, 'link', e.target.value)}
                            fullWidth
                        />
                        <Input
                            type="url"
                            placeholder="GitHub Link (optional)"
                            value={project.github}
                            onChange={(e) => onUpdate(index, 'github', e.target.value)}
                            fullWidth
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => onRemove(index)}
                        className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
                    >
                        <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove Project
                    </button>
                </div>
            ))}
        </section>
    );
}
