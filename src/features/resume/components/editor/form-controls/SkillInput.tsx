import { useState } from 'react';
import { Input } from '@/components/ui';

interface SkillInputProps {
    label: string;
    placeholder: string;
    skills: string[];
    onAdd: (skill: string) => void;
    onRemove: (index: number) => void;
    colorClass: string;
    showHelp?: boolean;
}

export default function SkillInput({
    label,
    placeholder,
    skills,
    onAdd,
    onRemove,
    colorClass,
    showHelp = false,
}: SkillInputProps) {
    const [inputValue, setInputValue] = useState('');

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (inputValue.trim()) {
                onAdd(inputValue.trim());
                setInputValue('');
            }
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Auto-add skill when comma or semicolon is typed
        if (value.includes(',') || value.includes(';')) {
            const skillsList = value.split(/[,;]/).map(s => s.trim()).filter(Boolean);
            skillsList.forEach(skill => onAdd(skill));
            setInputValue('');
        } else {
            setInputValue(value);
        }
    };

    return (
        <div>
            <label className="block text-sm font-bold text-foreground mb-3">
                {label}
            </label>
            {skills.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                    {skills.map((skill, idx) => (
                        <span
                            key={idx}
                            className={`group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border-2 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105 ${colorClass}`}
                        >
                            <span className="font-medium">{skill}</span>
                            <button
                                type="button"
                                onClick={() => onRemove(idx)}
                                className="hover:bg-white/20 dark:hover:bg-black/20 rounded-full p-1 transition-all duration-200 hover:scale-110"
                                aria-label={`Remove ${skill}`}
                            >
                                <svg
                                    className="w-3.5 h-3.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.5}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </span>
                    ))}
                </div>
            )}
            <Input
                type="text"
                placeholder={placeholder}
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                fullWidth
            />
            {showHelp && (
                <p className="mt-2 text-xs text-muted flex items-center gap-2">
                    <svg className="w-4 h-4 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Press <kbd className="px-2 py-1 text-xs font-bold bg-brand-accent/10 dark:bg-brand-accent-hover/50 text-brand-accent-hover dark:text-brand-accent-light border border-brand-accent-light dark:border-brand-accent-hover rounded-lg shadow-sm">Enter</kbd> to add, or use commas/semicolons
                </p>
            )}
        </div>
    );
}
