import { useCallback } from 'react';
import { ResumeContent } from '@/lib/types';

type SkillCategory = keyof ResumeContent['skills'];

export function useSkillsManager(
    skills: ResumeContent['skills'],
    onUpdate: (skills: ResumeContent['skills']) => void
) {
    const addSkill = useCallback((category: SkillCategory, skill: string) => {
        const trimmedSkill = skill.trim();
        if (!trimmedSkill) return;

        const currentSkills = skills[category] || [];
        if (currentSkills.includes(trimmedSkill)) return; // Avoid duplicates

        onUpdate({
            ...skills,
            [category]: [...currentSkills, trimmedSkill],
        });
    }, [skills, onUpdate]);

    const removeSkill = useCallback((category: SkillCategory, index: number) => {
        const currentSkills = skills[category] || [];
        onUpdate({
            ...skills,
            [category]: currentSkills.filter((_, i) => i !== index),
        });
    }, [skills, onUpdate]);

    return {
        addSkill,
        removeSkill,
    };
}
