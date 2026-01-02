import { useCallback } from 'react';
import { Project } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export function useProjectsManager(
    projects: Project[],
    onUpdate: (projects: Project[]) => void
) {
    const addProject = useCallback(() => {
        const newProject: Project = {
            id: uuidv4(),
            name: '',
            description: '',
            technologies: [],
            link: '',
            github: '',
            highlights: [],
        };
        onUpdate([...projects, newProject]);
    }, [projects, onUpdate]);

    const updateProject = useCallback(<K extends keyof Project>(
        index: number,
        field: K,
        value: Project[K]
    ) => {
        const updated = [...projects];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate(updated);
    }, [projects, onUpdate]);

    const removeProject = useCallback((index: number) => {
        onUpdate(projects.filter((_, i) => i !== index));
    }, [projects, onUpdate]);

    const updateHighlights = useCallback((projIndex: number, highlights: string[]) => {
        const updated = projects.map((proj, i) =>
            i === projIndex ? { ...proj, highlights } : proj
        );
        onUpdate(updated);
    }, [projects, onUpdate]);

    const addTechnology = useCallback((projIndex: number, technology: string) => {
        const trimmedTech = technology.trim();
        if (!trimmedTech) return;

        const proj = projects[projIndex];
        const currentTechs = proj.technologies || [];
        if (currentTechs.includes(trimmedTech)) return; // Avoid duplicates

        const updated = projects.map((p, i) =>
            i === projIndex
                ? { ...p, technologies: [...currentTechs, trimmedTech] }
                : p
        );
        onUpdate(updated);
    }, [projects, onUpdate]);

    const removeTechnology = useCallback((projIndex: number, techIndex: number) => {
        const proj = projects[projIndex];
        const currentTechs = proj.technologies || [];

        const updated = projects.map((p, i) =>
            i === projIndex
                ? { ...p, technologies: currentTechs.filter((_, ti) => ti !== techIndex) }
                : p
        );
        onUpdate(updated);
    }, [projects, onUpdate]);

    return {
        addProject,
        updateProject,
        removeProject,
        updateHighlights,
        addTechnology,
        removeTechnology,
    };
}
