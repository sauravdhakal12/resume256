import { useCallback } from 'react';
import { Education } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export function useEducationManager(
    education: Education[],
    onUpdate: (education: Education[]) => void
) {
    const addEducation = useCallback(() => {
        const newEducation: Education = {
            id: uuidv4(),
            institution: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            gpa: '',
            achievements: [],
        };
        onUpdate([...education, newEducation]);
    }, [education, onUpdate]);

    const updateEducation = useCallback(<K extends keyof Education>(
        index: number,
        field: K,
        value: Education[K]
    ) => {
        const updated = [...education];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate(updated);
    }, [education, onUpdate]);

    const removeEducation = useCallback((index: number) => {
        onUpdate(education.filter((_, i) => i !== index));
    }, [education, onUpdate]);

    const updateAchievements = useCallback((eduIndex: number, achievements: string[]) => {
        const updated = education.map((edu, i) =>
            i === eduIndex ? { ...edu, achievements } : edu
        );
        onUpdate(updated);
    }, [education, onUpdate]);

    return {
        addEducation,
        updateEducation,
        removeEducation,
        updateAchievements,
    };
}
