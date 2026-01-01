'use client';

import { useState } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../components/StepWrapper';
import { Input } from '@/components/ui';

interface SkillInputProps {
  label: string;
  placeholder: string;
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (index: number) => void;
  colorClass: string;
  icon: React.ReactNode;
}

function SkillInput({ label, placeholder, skills, onAdd, onRemove, colorClass, icon }: SkillInputProps) {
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
    if (value.includes(',') || value.includes(';')) {
      const skills = value.split(/[,;]/).map(s => s.trim()).filter(Boolean);
      skills.forEach(skill => onAdd(skill));
      setInputValue('');
    } else {
      setInputValue(value);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {icon}
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
          {label}
        </label>
      </div>
      
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className={`group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-normal border-2 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105 ${colorClass}`}
            >
              <span>{skill}</span>
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="hover:bg-black/20 dark:hover:bg-white/20 rounded-full p-1 transition-all duration-200 hover:scale-110"
                aria-label={`Remove ${skill}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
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
    </div>
  );
}

export default function SkillsStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
  tipsOpen,
  setTipsOpen,
}: StepComponentProps) {
  const addSkill = (category: string, skill: string) => {
    const trimmedSkill = skill.trim();
    if (!trimmedSkill) return;

    const currentSkills = content.skills[category as keyof typeof content.skills] || [];
    if (currentSkills.includes(trimmedSkill)) return;

    onUpdate({
      ...content,
      skills: {
        ...content.skills,
        [category]: [...currentSkills, trimmedSkill],
      },
    });
  };

  const removeSkill = (category: string, index: number) => {
    const currentSkills = content.skills[category as keyof typeof content.skills] || [];
    onUpdate({
      ...content,
      skills: {
        ...content.skills,
        [category]: currentSkills.filter((_, i) => i !== index),
      },
    });
  };

  const totalSkills = 
    (content.skills.technical?.length || 0) +
    (content.skills.languages?.length || 0) +
    (content.skills.frameworks?.length || 0) +
    (content.skills.tools?.length || 0);

  const hasMinimumSkills = totalSkills >= 3;

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextDisabled={!hasMinimumSkills}
      stepId="skills"
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              What are your skills?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Add at least 3 skills. Press Enter or use commas to add multiple at once.
            </p>
          </div>
        </div>

        {/* Skills Counter */}
        <div className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-success/5 to-brand-tertiary/5 dark:from-success-hover/20 dark:to-brand-tertiary-hover/20 rounded-xl border border-success/20 dark:border-success-hover">
          <span className="text-2xl font-bold text-success-hover dark:text-success">
            {totalSkills}
          </span>
          <span className="text-sm text-success-hover dark:text-success/30">
            skills added {hasMinimumSkills ? '✓' : '(minimum 3)'}
          </span>
        </div>

        {/* Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 space-y-6">
          <SkillInput
            label="Technical Skills"
            placeholder="e.g., System Design, Cloud Architecture"
            skills={content.skills.technical || []}
            onAdd={(skill) => addSkill('technical', skill)}
            onRemove={(index) => removeSkill('technical', index)}
            colorClass="bg-brand-primary/10 dark:bg-brand-primary-hover/50 text-brand-primary-hover dark:text-brand-primary/20 border-brand-primary/30 dark:border-brand-primary-hover"
            icon={
              <svg className="w-5 h-5 text-brand-primary-hover dark:text-brand-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />

          <SkillInput
            label="Programming Languages"
            placeholder="e.g., JavaScript, Python, TypeScript"
            skills={content.skills.languages || []}
            onAdd={(skill) => addSkill('languages', skill)}
            onRemove={(index) => removeSkill('languages', index)}
            colorClass="bg-success/10 dark:bg-success-hover/50 text-success-hover dark:text-success/20 border-success/30 dark:border-success-hover"
            icon={
              <svg className="w-5 h-5 text-success-hover dark:text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            }
          />

          <SkillInput
            label="Frameworks & Libraries"
            placeholder="e.g., React, Next.js, Node.js"
            skills={content.skills.frameworks || []}
            onAdd={(skill) => addSkill('frameworks', skill)}
            onRemove={(index) => removeSkill('frameworks', index)}
            colorClass="bg-brand-accent/10 dark:bg-brand-accent-hover/50 text-brand-accent-hover dark:text-brand-accent/20 border-brand-accent-light dark:border-brand-accent-hover"
            icon={
              <svg className="w-5 h-5 text-brand-accent-hover dark:text-brand-accent-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          />

          <SkillInput
            label="Tools & Technologies"
            placeholder="e.g., Docker, Git, AWS"
            skills={content.skills.tools || []}
            onAdd={(skill) => addSkill('tools', skill)}
            onRemove={(index) => removeSkill('tools', index)}
            colorClass="bg-warning/10 dark:bg-warning-hover/50 text-warning-hover dark:text-warning/20 border-warning/30 dark:border-warning-hover"
            icon={
              <svg className="w-5 h-5 text-warning-hover dark:text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
          />
        </div>
      </div>
    </StepWrapper>
  );
}

