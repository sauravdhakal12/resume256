import { useCallback } from 'react';
import { Experience } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export function useExperienceManager(
    experience: Experience[],
    onUpdate: (experience: Experience[]) => void
) {
    const addExperience = useCallback(() => {
        const newExperience: Experience = {
            id: uuidv4(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: [''],
            technologies: [],
        };
        onUpdate([...experience, newExperience]);
    }, [experience, onUpdate]);

    const updateExperience = useCallback(<K extends keyof Experience>(
        index: number,
        field: K,
        value: Experience[K]
    ) => {
        const updated = [...experience];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate(updated);
    }, [experience, onUpdate]);

    const removeExperience = useCallback((index: number) => {
        onUpdate(experience.filter((_, i) => i !== index));
    }, [experience, onUpdate]);

    const addTechnology = useCallback((expIndex: number, technology: string) => {
        const trimmedTech = technology.trim();
        if (!trimmedTech) return;

        const exp = experience[expIndex];
        const currentTechs = exp.technologies || [];
        if (currentTechs.includes(trimmedTech)) return; // Avoid duplicates

        const updated = experience.map((e, i) =>
            i === expIndex
                ? { ...e, technologies: [...currentTechs, trimmedTech] }
                : e
        );
        onUpdate(updated);
    }, [experience, onUpdate]);

    const removeTechnology = useCallback((expIndex: number, techIndex: number) => {
        const exp = experience[expIndex];
        const currentTechs = exp.technologies || [];

        const updated = experience.map((e, i) =>
            i === expIndex
                ? { ...e, technologies: currentTechs.filter((_, ti) => ti !== techIndex) }
                : e
        );
        onUpdate(updated);
    }, [experience, onUpdate]);

    return {
        addExperience,
        updateExperience,
        removeExperience,
        addTechnology,
        removeTechnology,
    };
}
