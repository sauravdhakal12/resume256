'use client';

import { useState } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input, Textarea } from '@/components/ui';
import BulletPointEditor from '@/components/BulletPointEditor';
import { Project } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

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
}: StepComponentProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const addProject = () => {
    const newProject: Project = {
      id: uuidv4(),
      name: '',
      description: '',
      technologies: [],
      link: '',
      github: '',
      highlights: [],
    };
    onUpdate({
      ...content,
      projects: [...content.projects, newProject],
    });
    setExpandedIndex(content.projects.length);
  };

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
    if (expandedIndex >= content.projects.length - 1) {
      setExpandedIndex(Math.max(0, content.projects.length - 2));
    }
  };

  const addTechnology = (projIndex: number, tech: string) => {
    const project = content.projects[projIndex];
    const currentTechs = project.technologies || [];
    if (currentTechs.includes(tech)) return;
    updateProject(projIndex, 'technologies', [...currentTechs, tech]);
  };

  const removeTechnology = (projIndex: number, techIndex: number) => {
    const project = content.projects[projIndex];
    const currentTechs = project.technologies || [];
    updateProject(projIndex, 'technologies', currentTechs.filter((_, i) => i !== techIndex));
  };

  const updateProjectHighlights = (projIndex: number, highlights: string[]) => {
    updateProject(projIndex, 'highlights', highlights);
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
              Showcase side projects, open source contributions, or portfolio work.
            </p>
          </div>
        </div>

        {/* Projects List */}
        {content.projects.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-4">No projects added yet</p>
            <button
              type="button"
              onClick={addProject}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add a Project
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {content.projects.map((project, index) => (
              <div
                key={project.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                {/* Project Header */}
                <button
                  type="button"
                  onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-gray-100">
                        {project.name || 'Project Name'}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                        {project.description || 'Add a description'}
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

                {/* Project Form */}
                {expandedIndex === index && (
                  <div className="px-6 pb-6 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <Input
                      type="text"
                      placeholder="Project Name *"
                      value={project.name}
                      onChange={(e) => updateProject(index, 'name', e.target.value)}
                      fullWidth
                      required
                    />

                    <Textarea
                      placeholder="Brief description of the project and your role"
                      value={project.description}
                      onChange={(e) => updateProject(index, 'description', e.target.value)}
                      rows={3}
                      fullWidth
                    />

                    <TechnologyInput
                      skills={project.technologies || []}
                      onAdd={(tech) => addTechnology(index, tech)}
                      onRemove={(techIndex) => removeTechnology(index, techIndex)}
                    />

                    <BulletPointEditor
                      label="Key Highlights & Impact"
                      placeholder="Add key features, results, or impact of this project..."
                      bullets={project.highlights || []}
                      onChange={(highlights) => updateProjectHighlights(index, highlights)}
                      maxBullets={5}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        type="url"
                        placeholder="Project Link (optional)"
                        value={project.link || ''}
                        onChange={(e) => updateProject(index, 'link', e.target.value)}
                        fullWidth
                      />
                      <Input
                        type="url"
                        placeholder="GitHub Link (optional)"
                        value={project.github || ''}
                        onChange={(e) => updateProject(index, 'github', e.target.value)}
                        fullWidth
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove this project
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Add Another Button */}
            <button
              type="button"
              onClick={addProject}
              className="w-full py-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-400 hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Another Project
            </button>
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

