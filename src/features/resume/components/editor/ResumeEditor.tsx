'use client';

import { ResumeContent, ResumeTheme } from '@/lib/types';
import { useResumeContent } from './hooks/useResumeContent';
import { useExperienceManager } from './hooks/useExperienceManager';
import { useEducationManager } from './hooks/useEducationManager';
import { useProjectsManager } from './hooks/useProjectsManager';
import { useSkillsManager } from './hooks/useSkillsManager';
import ContactSection from './sections/ContactSection';
import SummarySection from './sections/SummarySection';
import SkillsSection from './sections/SkillsSection';

// Import existing components that handle complex UI
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import ProjectsSection from './sections/ProjectsSection';

interface ResumeEditorProps {
    initialContent?: ResumeContent;
    onSave: (content: ResumeContent) => void;
    onCancel: () => void;
    onChange?: (content: ResumeContent) => void;
    hideActions?: boolean;
    theme?: ResumeTheme;
}

/**
 * Main Resume Editor Component
 * Orchestrates all sections and manages overall form state
 */
export default function ResumeEditor({
    initialContent,
    onSave,
    onCancel,
    onChange,
    hideActions = false,
    theme = 'professional',
}: ResumeEditorProps) {
    // Main content state management
    const {
        content,
        updateContent,
        updateContact,
        updateProfilePhoto,
        updateSummary,
    } = useResumeContent({ initialContent, onChange });

    // Section-specific managers
    const experienceManager = useExperienceManager(
        content.experience,
        (experience) => updateContent({ ...content, experience })
    );

    const educationManager = useEducationManager(
        content.education,
        (education) => updateContent({ ...content, education })
    );

    const projectsManager = useProjectsManager(
        content.projects,
        (projects) => updateContent({ ...content, projects })
    );

    const skillsManager = useSkillsManager(
        content.skills,
        (skills) => updateContent({ ...content, skills })
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(content);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <ContactSection
                contact={content.contact}
                theme={theme}
                onUpdate={updateContact}
                onPhotoChange={updateProfilePhoto}
            />

            <SummarySection
                summary={content.summary}
                onUpdate={updateSummary}
            />

            <SkillsSection
                skills={content.skills}
                onAdd={skillsManager.addSkill}
                onRemove={skillsManager.removeSkill}
            />

            <ExperienceSection
                experience={content.experience}
                onAdd={experienceManager.addExperience}
                onUpdate={experienceManager.updateExperience}
                onRemove={experienceManager.removeExperience}
                onAddTechnology={experienceManager.addTechnology}
                onRemoveTechnology={experienceManager.removeTechnology}
            />

            <EducationSection
                education={content.education}
                onAdd={educationManager.addEducation}
                onUpdate={educationManager.updateEducation}
                onRemove={educationManager.removeEducation}
                onUpdateAchievements={educationManager.updateAchievements}
            />

            <ProjectsSection
                projects={content.projects}
                onAdd={projectsManager.addProject}
                onUpdate={projectsManager.updateProject}
                onRemove={projectsManager.removeProject}
                onUpdateHighlights={projectsManager.updateHighlights}
                onAddTechnology={projectsManager.addTechnology}
                onRemoveTechnology={projectsManager.removeTechnology}
            />

            {!hideActions && (
                <div className="flex justify-end space-x-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-2 border border-border rounded-md text-foreground hover:bg-surface"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-brand-primary-hover dark:bg-brand-primary-hover text-white rounded-md hover:bg-brand-primary-hover dark:hover:bg-brand-primary-hover"
                    >
                        Save Resume
                    </button>
                </div>
            )}
        </form>
    );
}
