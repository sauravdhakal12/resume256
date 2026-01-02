import { Education } from '@/lib/types';
import { Input } from '@/components/ui';
import DatePicker from '@/components/ui/forms/DatePicker';
import BulletPointEditor from '../form-controls/BulletPointEditor';

interface EducationSectionProps {
    education: Education[];
    onAdd: () => void;
    onUpdate: <K extends keyof Education>(index: number, field: K, value: Education[K]) => void;
    onRemove: (index: number) => void;
    onUpdateAchievements: (eduIndex: number, achievements: string[]) => void;
}

export default function EducationSection({
    education,
    onAdd,
    onUpdate,
    onRemove,
    onUpdateAchievements,
}: EducationSectionProps) {
    return (
        <section id="education" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Education</h3>
                </div>
                <button
                    type="button"
                    onClick={onAdd}
                    className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
                    aria-label="Add Education"
                    title="Add Education"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
            {education.map((edu, index) => (
                <div
                    key={edu.id}
                    id={`education-${edu.id}`}
                    className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <Input
                            type="text"
                            placeholder="Institution *"
                            value={edu.institution}
                            onChange={(e) => onUpdate(index, 'institution', e.target.value)}
                            fullWidth
                            required
                        />
                        <Input
                            type="text"
                            placeholder="Degree *"
                            value={edu.degree}
                            onChange={(e) => onUpdate(index, 'degree', e.target.value)}
                            fullWidth
                            required
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <Input
                            type="text"
                            placeholder="Field of Study"
                            value={edu.field}
                            onChange={(e) => onUpdate(index, 'field', e.target.value)}
                            fullWidth
                        />
                        <Input
                            type="text"
                            placeholder="Location"
                            value={edu.location}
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
                                value={edu.startDate}
                                onChange={(value) => onUpdate(index, 'startDate', value)}
                                placeholder="Start Date"
                                maxDate={edu.endDate || undefined}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-foreground mb-2">
                                End Date
                            </label>
                            <DatePicker
                                value={edu.endDate || ''}
                                onChange={(value) => onUpdate(index, 'endDate', value)}
                                placeholder="End Date or Expected"
                                minDate={edu.startDate || undefined}
                            />
                        </div>
                    </div>
                    <div className="mb-4">
                        <Input
                            type="text"
                            placeholder="GPA (optional)"
                            value={edu.gpa}
                            onChange={(e) => onUpdate(index, 'gpa', e.target.value)}
                            fullWidth
                        />
                    </div>
                    <BulletPointEditor
                        label="Achievements & Activities"
                        placeholder="Add honors, awards, relevant coursework, or activities..."
                        bullets={edu.achievements || []}
                        onChange={(achievements) => onUpdateAchievements(index, achievements)}
                        maxBullets={5}
                    />
                    <button
                        type="button"
                        onClick={() => onRemove(index)}
                        className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
                    >
                        <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove Education
                    </button>
                </div>
            ))}
        </section>
    );
}
