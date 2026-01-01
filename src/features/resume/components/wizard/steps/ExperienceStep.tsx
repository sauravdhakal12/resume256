'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../components/StepWrapper';
import { Input } from '@/components/ui';
import DatePicker from '@/components/ui/forms/DatePicker';
import BulletPointEditor from '@/features/resume/components/editor/form-controls/BulletPointEditor';
import { Experience } from '@/lib/types';
import { useState } from 'react';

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
      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">
        Technologies Used
      </label>
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {skills.map((tech, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-normal bg-info/10 dark:bg-info/50 text-info dark:text-info/20 border border-info/30 dark:border-info"
            >
              <span>{tech}</span>
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="hover:bg-info/20 dark:hover:bg-info rounded-full p-0.5"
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
  tipsOpen,
  setTipsOpen,
  selectedItemId,
  onAddItem,
}: StepComponentProps) {
  // Use selectedItemId to determine which experience to show
  const selectedIndex = selectedItemId
    ? content.experience.findIndex(exp => exp.id === selectedItemId)
    : 0;

  // If selectedItemId is provided but not found, or if there are no experiences, use 0
  const effectiveIndex = selectedIndex >= 0 ? selectedIndex : 0;

  // Remove dateError state, not needed for calendar disabling UX

  // Note: Drag-and-drop reordering and adding items is now handled in the VerticalProgressTracker sidebar

  const updateExperience = <K extends keyof Experience>(index: number, field: K, value: Experience[K]) => {
    const updated = [...content.experience];
    const newExp = { ...updated[index], [field]: value };
    updated[index] = newExp;
    onUpdate({ ...content, experience: updated });
  };

  const removeExperience = (index: number) => {
    onUpdate({
      ...content,
      experience: content.experience.filter((_, i) => i !== index),
    });
  };

  const addTechnology = (tech: string) => {
    const exp = content.experience[effectiveIndex];
    const currentTechs = exp.technologies || [];
    if (currentTechs.includes(tech)) return;
    updateExperience(effectiveIndex, 'technologies', [...currentTechs, tech]);
  };

  const removeTechnology = (techIndex: number) => {
    const exp = content.experience[effectiveIndex];
    const currentTechs = exp.technologies || [];
    updateExperience(effectiveIndex, 'technologies', currentTechs.filter((_, i) => i !== techIndex));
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
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Your work experience
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Add your most recent or relevant positions. Use the sidebar to add or reorder entries.
            </p>
          </div>
        </div>

        {/* Experience Content */}
        {content.experience.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-6">No work experience added yet</p>
            {onAddItem && (
              <button
                onClick={() => onAddItem('experience')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-accent-hover hover:bg-brand-accent-hover dark:bg-brand-accent dark:hover:bg-brand-accent-hover text-white font-bold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Position
              </button>
            )}
          </div>
        ) : (
          <div>
            {/* Full-width Experience Form */}
            {content.experience[effectiveIndex] && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 p-6 space-y-4">
                {/* Remove button at the top */}
                <div className="flex justify-start mb-2">
                  <button
                    type="button"
                    onClick={() => removeExperience(effectiveIndex)}
                    className="text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 flex items-center gap-2 transition-colors"
                    title="Remove this position"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    placeholder="Company *"
                    value={content.experience[effectiveIndex].company}
                    onChange={(e) => updateExperience(effectiveIndex, 'company', e.target.value)}
                    fullWidth
                    required
                  />
                  <Input
                    type="text"
                    placeholder="Position *"
                    value={content.experience[effectiveIndex].position}
                    onChange={(e) => updateExperience(effectiveIndex, 'position', e.target.value)}
                    fullWidth
                    required
                  />
                </div>

                <Input
                  type="text"
                  placeholder="Location (optional)"
                  value={content.experience[effectiveIndex].location}
                  onChange={(e) => updateExperience(effectiveIndex, 'location', e.target.value)}
                  fullWidth
                />

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <DatePicker
                    value={content.experience[effectiveIndex].startDate}
                    onChange={(value) => updateExperience(effectiveIndex, 'startDate', value)}
                    placeholder="Start Date"
                    maxDate={content.experience[effectiveIndex].endDate || undefined}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <DatePicker
                    value={content.experience[effectiveIndex].endDate || ''}
                    onChange={(value) => updateExperience(effectiveIndex, 'endDate', value)}
                    placeholder="End Date"
                    disabled={content.experience[effectiveIndex].current}
                    minDate={content.experience[effectiveIndex].startDate || undefined}
                  />
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={content.experience[effectiveIndex].current}
                    onChange={(e) => updateExperience(effectiveIndex, 'current', e.target.checked)}
                    className="w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 text-warning-hover focus:ring-2 focus:ring-warning"
                  />
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    I currently work here
                  </span>
                </label>

                <BulletPointEditor
                  label="Key Achievements & Responsibilities"
                  placeholder="Led development of microservices architecture..."
                  bullets={content.experience[effectiveIndex].description.filter(d => d.trim())}
                  onChange={(bullets) => updateExperience(effectiveIndex, 'description', bullets)}
                  maxBullets={5}
                />

                <TechnologyInput
                  skills={content.experience[effectiveIndex].technologies || []}
                  onAdd={addTechnology}
                  onRemove={removeTechnology}
                />

                {/* Additional Details Section */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
                    Additional Details (Optional)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        Team Size
                      </label>
                      <Input
                        type="number"
                        placeholder="e.g., 5"
                        value={content.experience[effectiveIndex].teamSize ?? ''}
                        onChange={(e) => updateExperience(effectiveIndex, 'teamSize', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                        fullWidth
                        min={1}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        Scale / App Size
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g., 1M+ users, 200 screens"
                        value={content.experience[effectiveIndex].appSize ?? ''}
                        onChange={(e) => updateExperience(effectiveIndex, 'appSize', e.target.value || undefined)}
                        fullWidth
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        Contract / Company URL
                      </label>
                      <Input
                        type="url"
                        placeholder="https://client.com"
                        value={content.experience[effectiveIndex].companyUrl ?? ''}
                        onChange={(e) => updateExperience(effectiveIndex, 'companyUrl', e.target.value || undefined)}
                        fullWidth
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        Project URL
                      </label>
                      <Input
                        type="url"
                        placeholder="https://project.example.com"
                        value={content.experience[effectiveIndex].projectUrl ?? ''}
                        onChange={(e) => updateExperience(effectiveIndex, 'projectUrl', e.target.value || undefined)}
                        fullWidth
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

