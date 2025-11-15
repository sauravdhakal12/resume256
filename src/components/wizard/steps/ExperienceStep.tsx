'use client';

import { useState } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input, Textarea } from '@/components/ui';
import DatePicker from '@/components/DatePicker';
import { Experience } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface SkillInputProps {
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (index: number) => void;
}

function TechnologyInput({ skills, onAdd, onRemove }: SkillInputProps) {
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
      const techs = value.split(/[,;]/).map(s => s.trim()).filter(Boolean);
      techs.forEach(tech => onAdd(tech));
      setInputValue('');
    } else {
      setInputValue(value);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Technologies Used
      </label>
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {skills.map((tech, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-200 border border-cyan-300 dark:border-cyan-700"
            >
              <span>{tech}</span>
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="hover:bg-cyan-200 dark:hover:bg-cyan-800 rounded-full p-0.5"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          ))}
        </div>
      )}
      <Input
        type="text"
        placeholder="e.g., React, Node.js, PostgreSQL"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        fullWidth
      />
    </div>
  );
}

export default function ExperienceStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
}: StepComponentProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const addExperience = () => {
    const newExp: Experience = {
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
    onUpdate({
      ...content,
      experience: [...content.experience, newExp],
    });
    setExpandedIndex(content.experience.length);
  };

  const updateExperience = <K extends keyof Experience>(index: number, field: K, value: Experience[K]) => {
    const updated = [...content.experience];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...content, experience: updated });
  };

  const removeExperience = (index: number) => {
    onUpdate({
      ...content,
      experience: content.experience.filter((_, i) => i !== index),
    });
    if (expandedIndex >= content.experience.length - 1) {
      setExpandedIndex(Math.max(0, content.experience.length - 2));
    }
  };

  const addTechnology = (expIndex: number, tech: string) => {
    const exp = content.experience[expIndex];
    const currentTechs = exp.technologies || [];
    if (currentTechs.includes(tech)) return;
    updateExperience(expIndex, 'technologies', [...currentTechs, tech]);
  };

  const removeTechnology = (expIndex: number, techIndex: number) => {
    const exp = content.experience[expIndex];
    const currentTechs = exp.technologies || [];
    updateExperience(expIndex, 'technologies', currentTechs.filter((_, i) => i !== techIndex));
  };

  const hasValidExperience = content.experience.some(
    exp => exp.company.trim() !== '' && exp.position.trim() !== ''
  );

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextDisabled={!hasValidExperience}
      showSkip={content.experience.length === 0}
      onSkip={onNext}
      stepId="experience"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Your work experience
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Add your most recent or relevant positions. Start with your current or most recent job.
            </p>
          </div>
        </div>

        {/* Experience List */}
        {content.experience.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-4">No work experience added yet</p>
            <button
              type="button"
              onClick={addExperience}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Your First Job
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {content.experience.map((exp, index) => (
              <div
                key={exp.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                {/* Experience Header - Always Visible */}
                <button
                  type="button"
                  onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-gray-100">
                        {exp.position || 'Position'} {exp.company && `at ${exp.company}`}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {exp.startDate || 'Start date'} - {exp.current ? 'Present' : exp.endDate || 'End date'}
                      </p>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${expandedIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Experience Form - Expandable */}
                {expandedIndex === index && (
                  <div className="px-6 pb-6 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        placeholder="Company *"
                        value={exp.company}
                        onChange={(e) => updateExperience(index, 'company', e.target.value)}
                        fullWidth
                        required
                      />
                      <Input
                        type="text"
                        placeholder="Position *"
                        value={exp.position}
                        onChange={(e) => updateExperience(index, 'position', e.target.value)}
                        fullWidth
                        required
                      />
                    </div>

                    <Input
                      type="text"
                      placeholder="Location (optional)"
                      value={exp.location}
                      onChange={(e) => updateExperience(index, 'location', e.target.value)}
                      fullWidth
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Start Date
                        </label>
                        <DatePicker
                          value={exp.startDate}
                          onChange={(value) => updateExperience(index, 'startDate', value)}
                          placeholder="Start Date"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          End Date
                        </label>
                        <DatePicker
                          value={exp.endDate || ''}
                          onChange={(value) => updateExperience(index, 'endDate', value)}
                          placeholder="End Date"
                          disabled={exp.current}
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                        className="w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 text-orange-600 focus:ring-2 focus:ring-orange-500"
                      />
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        I currently work here
                      </span>
                    </label>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Description (one bullet point per line)
                      </label>
                      <Textarea
                        placeholder="• Led development of microservices architecture&#10;• Improved system performance by 40%&#10;• Mentored team of 5 engineers"
                        value={exp.description.join('\n')}
                        onChange={(e) => updateExperience(index, 'description', e.target.value.split('\n'))}
                        rows={4}
                        fullWidth
                      />
                    </div>

                    <TechnologyInput
                      skills={exp.technologies || []}
                      onAdd={(tech) => addTechnology(index, tech)}
                      onRemove={(techIndex) => removeTechnology(index, techIndex)}
                    />

                    <button
                      type="button"
                      onClick={() => removeExperience(index)}
                      className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove this position
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Add Another Button */}
            <button
              type="button"
              onClick={addExperience}
              className="w-full py-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-400 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Another Position
            </button>
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

