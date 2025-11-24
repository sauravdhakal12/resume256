'use client';

import { useState } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input, Textarea } from '@/components/ui';
import BulletPointEditor from '@/components/editor/BulletPointEditor';
import { Project } from '@/lib/types';

interface TechnologyInputProps {
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (index: number) => void;
}

function TechnologyInput({ skills, onAdd, onRemove }: TechnologyInputProps) {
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

export default function ProjectsStep({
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
  // Use selectedItemId to determine which project to show
  const selectedIndex = selectedItemId
    ? content.projects.findIndex(proj => proj.id === selectedItemId)
    : 0;

  // If selectedItemId is provided but not found, or if there are no projects, use 0
  const effectiveIndex = selectedIndex >= 0 ? selectedIndex : 0;

  // Note: Drag-and-drop reordering and adding items is now handled in the VerticalProgressTracker sidebar

  const updateProject = <K extends keyof Project>(index: number, field: K, value: Project[K]) => {
    const updated = [...content.projects];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...content, projects: updated });
  };

  const removeProject = (index: number) => {
    onUpdate({
      ...content,
      projects: content.projects.filter((_, i) => i !== index),
    });
  };

  const addTechnology = (tech: string) => {
    const project = content.projects[effectiveIndex];
    const currentTechs = project.technologies || [];
    if (currentTechs.includes(tech)) return;
    updateProject(effectiveIndex, 'technologies', [...currentTechs, tech]);
  };

  const removeTechnology = (techIndex: number) => {
    const project = content.projects[effectiveIndex];
    const currentTechs = project.technologies || [];
    updateProject(effectiveIndex, 'technologies', currentTechs.filter((_, i) => i !== techIndex));
  };

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      showSkip={true}
      onSkip={onNext}
      stepId="projects"
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Personal projects (Optional)
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showcase side projects, open source contributions, or portfolio work. Use the sidebar to add or reorder entries.
            </p>
          </div>
        </div>

        {/* Projects Content */}
        {content.projects.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-6">No projects added yet</p>
            {onAddItem && (
              <button
                onClick={() => onAddItem('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Project
              </button>
            )}
          </div>
        ) : (
          <div>
            {/* Full-width Project Form */}
            {content.projects[effectiveIndex] && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 p-6 space-y-4">
                {/* Remove button at the top */}
                <div className="flex justify-start mb-2">
                  <button
                    type="button"
                    onClick={() => removeProject(effectiveIndex)}
                    className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2 transition-colors"
                    title="Remove this project"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>

                <Input
                  type="text"
                  placeholder="Project Name *"
                  value={content.projects[effectiveIndex].name}
                  onChange={(e) => updateProject(effectiveIndex, 'name', e.target.value)}
                  fullWidth
                  required
                />

                <Textarea
                  placeholder="Brief description of the project and your role"
                  value={content.projects[effectiveIndex].description}
                  onChange={(e) => updateProject(effectiveIndex, 'description', e.target.value)}
                  rows={3}
                  fullWidth
                />

                <TechnologyInput
                  skills={content.projects[effectiveIndex].technologies || []}
                  onAdd={addTechnology}
                  onRemove={removeTechnology}
                />

                <BulletPointEditor
                  label="Key Highlights & Impact"
                  placeholder="Add key features, results, or impact of this project..."
                  bullets={content.projects[effectiveIndex].highlights || []}
                  onChange={(highlights) => updateProject(effectiveIndex, 'highlights', highlights)}
                  maxBullets={5}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    type="url"
                    placeholder="Project Link (optional)"
                    value={content.projects[effectiveIndex].link || ''}
                    onChange={(e) => updateProject(effectiveIndex, 'link', e.target.value)}
                    fullWidth
                  />
                  <Input
                    type="url"
                    placeholder="GitHub Link (optional)"
                    value={content.projects[effectiveIndex].github || ''}
                    onChange={(e) => updateProject(effectiveIndex, 'github', e.target.value)}
                    fullWidth
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

