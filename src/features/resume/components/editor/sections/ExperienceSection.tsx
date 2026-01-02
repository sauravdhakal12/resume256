import { Experience } from '@/lib/types';
import { Input } from '@/components/ui';
import DatePicker from '@/components/ui/forms/DatePicker';
import BulletPointEditor from '../form-controls/BulletPointEditor';
import SkillInput from '../form-controls/SkillInput';

interface ExperienceSectionProps {
    experience: Experience[];
    onAdd: () => void;
    onUpdate: <K extends keyof Experience>(index: number, field: K, value: Experience[K]) => void;
    onRemove: (index: number) => void;
    onAddTechnology: (expIndex: number, technology: string) => void;
    onRemoveTechnology: (expIndex: number, techIndex: number) => void;
}

export default function ExperienceSection({
    experience,
    onAdd,
    onUpdate,
    onRemove,
    onAddTechnology,
    onRemoveTechnology,
}: ExperienceSectionProps) {
    return (
        <section id="experience" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Work Experience</h3>
                </div>
                <button
                    type="button"
                    onClick={onAdd}
                    className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
                    aria-label="Add Experience"
                    title="Add Experience"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
            {experience.map((exp, index) => (
                <div
                    key={exp.id}
                    id={`experience-${exp.id}`}
                    className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <Input
                            type="text"
                            placeholder="Company *"
                            value={exp.company}
                            onChange={(e) => onUpdate(index, 'company', e.target.value)}
                            fullWidth
                            required
                        />
                        <Input
                            type="text"
                            placeholder="Position *"
                            value={exp.position}
                            onChange={(e) => onUpdate(index, 'position', e.target.value)}
                            fullWidth
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <Input
                            type="text"
                            placeholder="Location"
                            value={exp.location}
                            onChange={(e) => onUpdate(index, 'location', e.target.value)}
                            fullWidth
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-bold text-foreground mb-2">
                                Start Date
                            </label>
                            <DatePicker
                                value={exp.startDate}
                                onChange={(value) => onUpdate(index, 'startDate', value)}
                                placeholder="Start Date"
                                maxDate={exp.endDate || undefined}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-foreground mb-2">
                                End Date
                            </label>
                            <DatePicker
                                value={exp.endDate || ''}
                                onChange={(value) => onUpdate(index, 'endDate', value)}
                                placeholder="End Date"
                                disabled={exp.current}
                                minDate={exp.startDate || undefined}
                            />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={exp.current}
                                onChange={(e) => onUpdate(index, 'current', e.target.checked)}
                                className="w-5 h-5 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-brand-accent-hover focus:ring-2 focus:ring-brand-accent transition-all duration-200"
                            />
                            <span className="text-sm font-bold text-foreground">Current Position</span>
                        </label>
                    </div>
                    <BulletPointEditor
                        label="Key Achievements & Responsibilities"
                        placeholder="Describe your accomplishments, responsibilities, and impact in this role..."
                        bullets={exp.description.filter(d => d.trim())}
                        onChange={(bullets) => onUpdate(index, 'description', bullets)}
                        maxBullets={5}
                    />
                    <div className="mb-4">
                        <SkillInput
                            label="Technologies Used"
                            placeholder="Type a technology and press Enter (e.g., React)"
                            skills={exp.technologies || []}
                            onAdd={(tech) => onAddTechnology(index, tech)}
                            onRemove={(techIndex) => onRemoveTechnology(index, techIndex)}
                            colorClass="bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-600"
                        />
                    </div>
                    <div className="mb-4 p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50/50 dark:bg-gray-700/20">
                        <div className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Additional Details (Optional)
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                type="url"
                                placeholder="Company URL (e.g., https://client.com)"
                                value={exp.companyUrl || ''}
                                onChange={(e) => onUpdate(index, 'companyUrl', e.target.value)}
                                fullWidth
                            />
                            <Input
                                type="number"
                                placeholder="Team Size (e.g., 10)"
                                value={exp.teamSize?.toString() || ''}
                                onChange={(e) => onUpdate(index, 'teamSize', e.target.value ? parseInt(e.target.value) : undefined)}
                                fullWidth
                                min="1"
                            />
                            <Input
                                type="text"
                                placeholder="App/Project Size (e.g., 200 screens)"
                                value={exp.appSize || ''}
                                onChange={(e) => onUpdate(index, 'appSize', e.target.value)}
                                fullWidth
                            />
                            <Input
                                type="url"
                                placeholder="Project URL (e.g., https://project.com)"
                                value={exp.projectUrl || ''}
                                onChange={(e) => onUpdate(index, 'projectUrl', e.target.value)}
                                fullWidth
                            />
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => onRemove(index)}
                        className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
                    >
                        <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove Experience
                    </button>
                </div>
            ))}
        </section>
    );
}
