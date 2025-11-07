'use client';

import { useState } from 'react';
import { ResumeContent, Experience, Education, Project } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface ResumeEditorProps {
  initialContent?: ResumeContent;
  onSave: (content: ResumeContent) => void;
  onCancel: () => void;
  onChange?: (content: ResumeContent) => void;
  hideActions?: boolean;
}

interface SkillInputProps {
  label: string;
  placeholder: string;
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (index: number) => void;
  colorClass: string;
}

function SkillInput({ label, placeholder, skills, onAdd, onRemove, colorClass }: SkillInputProps) {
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
      const skills = value.split(/[,;]/).map(s => s.trim()).filter(Boolean);
      skills.forEach(skill => onAdd(skill));
      setInputValue('');
    } else {
      setInputValue(value);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      {skills.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${colorClass}`}
            >
              <span>{skill}</span>
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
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
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </span>
          ))}
        </div>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
        Press <kbd className="px-1.5 py-0.5 text-xs font-semibold bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded">Enter</kbd> to add, or use commas/semicolons
      </p>
    </div>
  );
}

export default function ResumeEditor({
  initialContent,
  onSave,
  onCancel,
  onChange,
  hideActions = false,
}: ResumeEditorProps) {
  const [content, setContent] = useState<ResumeContent>(
    initialContent || {
      contact: {
        name: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        website: '',
      },
      summary: '',
      experience: [],
      skills: {
        technical: [],
        languages: [],
        frameworks: [],
        tools: [],
        other: [],
      },
      education: [],
      projects: [],
    }
  );

  const inputClass =
    'border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400';
  const textAreaClass = inputClass + ' w-full';

  const updateContent = (newContent: ResumeContent) => {
    setContent(newContent);
    onChange?.(newContent);
  };

  const updateContact = (field: string, value: string) => {
    const newContent = {
      ...content,
      contact: { ...content.contact, [field]: value },
    };
    updateContent(newContent);
  };

  const addExperience = () => {
    const newContent = {
      ...content,
      experience: [
        ...content.experience,
        {
          id: uuidv4(),
          company: '',
          position: '',
          location: '',
          startDate: '',
          endDate: '',
          current: false,
          description: [''],
          technologies: [],
        },
      ],
    };
    updateContent(newContent);
  };

const updateExperience = <K extends keyof Experience>(index: number, field: K, value: Experience[K]) => {
    const updated = [...content.experience];
    updated[index] = { ...updated[index], [field]: value };
    const newContent = { ...content, experience: updated };
    updateContent(newContent);
  };

  const removeExperience = (index: number) => {
    const newContent = {
      ...content,
      experience: content.experience.filter((_, i) => i !== index),
    };
    updateContent(newContent);
  };

  const addEducation = () => {
    const newContent = {
      ...content,
      education: [
        ...content.education,
        {
          id: uuidv4(),
          institution: '',
          degree: '',
          field: '',
          location: '',
          startDate: '',
          endDate: '',
          gpa: '',
          achievements: [],
        },
      ],
    };
    updateContent(newContent);
  };

const updateEducation = <K extends keyof Education>(index: number, field: K, value: Education[K]) => {
    const updated = [...content.education];
    updated[index] = { ...updated[index], [field]: value };
    const newContent = { ...content, education: updated };
    updateContent(newContent);
  };

  const removeEducation = (index: number) => {
    const newContent = {
      ...content,
      education: content.education.filter((_, i) => i !== index),
    };
    updateContent(newContent);
  };

  const addProject = () => {
    const newContent = {
      ...content,
      projects: [
        ...content.projects,
        {
          id: uuidv4(),
          name: '',
          description: '',
          technologies: [],
          link: '',
          github: '',
          highlights: [],
        },
      ],
    };
    updateContent(newContent);
  };

const updateProject = <K extends keyof Project>(index: number, field: K, value: Project[K]) => {
    const updated = [...content.projects];
    updated[index] = { ...updated[index], [field]: value };
    const newContent = { ...content, projects: updated };
    updateContent(newContent);
  };

  const removeProject = (index: number) => {
    const newContent = {
      ...content,
      projects: content.projects.filter((_, i) => i !== index),
    };
    updateContent(newContent);
  };

  const updateSkills = (category: string, value: string) => {
    const newContent = {
      ...content,
      skills: {
        ...content.skills,
        // Accept both commas and semicolons as separators
        [category]: value.split(/[,;]/).map((s) => s.trim()).filter(Boolean),
      },
    };
    updateContent(newContent);
  };

  const addSkill = (category: string, skill: string) => {
    const trimmedSkill = skill.trim();
    if (!trimmedSkill) return;

    const currentSkills = content.skills[category as keyof typeof content.skills] || [];
    if (currentSkills.includes(trimmedSkill)) return; // Avoid duplicates

    const newContent = {
      ...content,
      skills: {
        ...content.skills,
        [category]: [...currentSkills, trimmedSkill],
      },
    };
    updateContent(newContent);
  };

  const removeSkill = (category: string, index: number) => {
    const currentSkills = content.skills[category as keyof typeof content.skills] || [];
    const newContent = {
      ...content,
      skills: {
        ...content.skills,
        [category]: currentSkills.filter((_, i) => i !== index),
      },
    };
    updateContent(newContent);
  };

  const addExperienceTechnology = (expIndex: number, technology: string) => {
    const trimmedTech = technology.trim();
    if (!trimmedTech) return;

    const experience = content.experience[expIndex];
    const currentTechs = experience.technologies || [];
    if (currentTechs.includes(trimmedTech)) return; // Avoid duplicates

    const newContent = {
      ...content,
      experience: content.experience.map((exp, i) =>
        i === expIndex
          ? { ...exp, technologies: [...currentTechs, trimmedTech] }
          : exp
      ),
    };
    updateContent(newContent);
  };

  const removeExperienceTechnology = (expIndex: number, techIndex: number) => {
    const experience = content.experience[expIndex];
    const currentTechs = experience.technologies || [];

    const newContent = {
      ...content,
      experience: content.experience.map((exp, i) =>
        i === expIndex
          ? { ...exp, technologies: currentTechs.filter((_, ti) => ti !== techIndex) }
          : exp
      ),
    };
    updateContent(newContent);
  };

  const addProjectTechnology = (projIndex: number, technology: string) => {
    const trimmedTech = technology.trim();
    if (!trimmedTech) return;

    const project = content.projects[projIndex];
    const currentTechs = project.technologies || [];
    if (currentTechs.includes(trimmedTech)) return; // Avoid duplicates

    const newContent = {
      ...content,
      projects: content.projects.map((proj, i) =>
        i === projIndex
          ? { ...proj, technologies: [...currentTechs, trimmedTech] }
          : proj
      ),
    };
    updateContent(newContent);
  };

  const removeProjectTechnology = (projIndex: number, techIndex: number) => {
    const project = content.projects[projIndex];
    const currentTechs = project.technologies || [];

    const newContent = {
      ...content,
      projects: content.projects.map((proj, i) =>
        i === projIndex
          ? { ...proj, technologies: currentTechs.filter((_, ti) => ti !== techIndex) }
          : proj
      ),
    };
    updateContent(newContent);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(content);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Contact Information */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name *"
            value={content.contact.name}
            onChange={(e) => updateContact('name', e.target.value)}
            className={inputClass}
            required
          />
          <input
            type="email"
            placeholder="Email *"
            value={content.contact.email}
            onChange={(e) => updateContact('email', e.target.value)}
            className={inputClass}
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={content.contact.phone}
            onChange={(e) => updateContact('phone', e.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Location"
            value={content.contact.location}
            onChange={(e) => updateContact('location', e.target.value)}
            className={inputClass}
          />
          <input
            type="url"
            placeholder="LinkedIn URL"
            value={content.contact.linkedin}
            onChange={(e) => updateContact('linkedin', e.target.value)}
            className={inputClass}
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={content.contact.github}
            onChange={(e) => updateContact('github', e.target.value)}
            className={inputClass}
          />
          <input
            type="url"
            placeholder="Website URL"
            value={content.contact.website}
            onChange={(e) => updateContact('website', e.target.value)}
            className={`${inputClass} md:col-span-2`}
          />
        </div>
      </section>

      {/* Summary */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Professional Summary</h3>
        <textarea
          placeholder="Write a brief professional summary..."
          value={content.summary}
          onChange={(e) => updateContent({ ...content, summary: e.target.value })}
          className={`${textAreaClass} h-32`}
          rows={4}
        />
      </section>

      {/* Skills */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Skills</h3>
        <div className="space-y-5">
          <SkillInput
            label="Technical Skills"
            placeholder="Type a skill and press Enter (e.g., System Design)"
            skills={content.skills.technical || []}
            onAdd={(skill) => addSkill('technical', skill)}
            onRemove={(index) => removeSkill('technical', index)}
            colorClass="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-blue-200 dark:border-blue-700"
          />
          <SkillInput
            label="Programming Languages"
            placeholder="Type a language and press Enter (e.g., JavaScript)"
            skills={content.skills.languages || []}
            onAdd={(skill) => addSkill('languages', skill)}
            onRemove={(index) => removeSkill('languages', index)}
            colorClass="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-200 dark:border-green-700"
          />
          <SkillInput
            label="Frameworks & Libraries"
            placeholder="Type a framework and press Enter (e.g., React)"
            skills={content.skills.frameworks || []}
            onAdd={(skill) => addSkill('frameworks', skill)}
            onRemove={(index) => removeSkill('frameworks', index)}
            colorClass="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 border-purple-200 dark:border-purple-700"
          />
          <SkillInput
            label="Tools & Technologies"
            placeholder="Type a tool and press Enter (e.g., Docker)"
            skills={content.skills.tools || []}
            onAdd={(skill) => addSkill('tools', skill)}
            onRemove={(index) => removeSkill('tools', index)}
            colorClass="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 border-orange-200 dark:border-orange-700"
          />
        </div>
      </section>

      {/* Experience */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Work Experience</h3>
          <button
            type="button"
            onClick={addExperience}
            className="text-sm bg-green-600 dark:bg-green-700 text-white px-3 py-1 rounded hover:bg-green-700 dark:hover:bg-green-600"
          >
            + Add Experience
          </button>
        </div>
        {content.experience.map((exp, index) => (
          <div key={exp.id} className="mb-6 p-4 border rounded">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                placeholder="Company *"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                className={inputClass}
                required
              />
              <input
                type="text"
                placeholder="Position *"
                value={exp.position}
                onChange={(e) => updateExperience(index, 'position', e.target.value)}
                className={inputClass}
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={exp.location}
                onChange={(e) => updateExperience(index, 'location', e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Start Date (e.g., Jan 2020)"
                value={exp.startDate}
                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="End Date (e.g., Dec 2022)"
                value={exp.endDate}
                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                className={inputClass}
                disabled={exp.current}
              />
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Current Position</span>
              </label>
            </div>
            <textarea
              placeholder="Description (one bullet point per line)"
              value={exp.description.join('\n')}
              onChange={(e) =>
                updateExperience(index, 'description', e.target.value.split('\n'))
              }
              className={`${textAreaClass} mb-3`}
              rows={4}
            />
            <div className="mb-3">
              <SkillInput
                label="Technologies Used"
                placeholder="Type a technology and press Enter (e.g., React)"
                skills={exp.technologies || []}
                onAdd={(tech) => addExperienceTechnology(index, tech)}
                onRemove={(techIndex) => removeExperienceTechnology(index, techIndex)}
                colorClass="bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200 border-cyan-200 dark:border-cyan-700"
              />
            </div>
            <button
              type="button"
              onClick={() => removeExperience(index)}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Remove Experience
            </button>
          </div>
        ))}
      </section>

      {/* Education */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Education</h3>
          <button
            type="button"
            onClick={addEducation}
            className="text-sm bg-green-600 dark:bg-green-700 text-white px-3 py-1 rounded hover:bg-green-700 dark:hover:bg-green-600"
          >
            + Add Education
          </button>
        </div>
        {content.education.map((edu, index) => (
          <div key={edu.id} className="mb-6 p-4 border rounded">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                placeholder="Institution *"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                className={inputClass}
                required
              />
              <input
                type="text"
                placeholder="Degree *"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className={inputClass}
                required
              />
              <input
                type="text"
                placeholder="Field of Study"
                value={edu.field}
                onChange={(e) => updateEducation(index, 'field', e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Location"
                value={edu.location}
                onChange={(e) => updateEducation(index, 'location', e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Start Date"
                value={edu.startDate}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="End Date"
                value={edu.endDate}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                className={inputClass}
              />
            </div>
            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Remove Education
            </button>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Projects</h3>
          <button
            type="button"
            onClick={addProject}
            className="text-sm bg-green-600 dark:bg-green-700 text-white px-3 py-1 rounded hover:bg-green-700 dark:hover:bg-green-600"
          >
            + Add Project
          </button>
        </div>
        {content.projects.map((project, index) => (
          <div key={project.id} className="mb-6 p-4 border rounded">
            <div className="grid grid-cols-1 gap-3 mb-3">
              <input
                type="text"
                placeholder="Project Name *"
                value={project.name}
                onChange={(e) => updateProject(index, 'name', e.target.value)}
                className={inputClass}
                required
              />
              <textarea
                placeholder="Project Description"
                value={project.description}
                onChange={(e) => updateProject(index, 'description', e.target.value)}
                className={textAreaClass}
                rows={3}
              />
              <div className="md:col-span-2">
                <SkillInput
                  label="Technologies Used"
                  placeholder="Type a technology and press Enter (e.g., React)"
                  skills={project.technologies || []}
                  onAdd={(tech) => addProjectTechnology(index, tech)}
                  onRemove={(techIndex) => removeProjectTechnology(index, techIndex)}
                  colorClass="bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200 border-cyan-200 dark:border-cyan-700"
                />
              </div>
              <input
                type="url"
                placeholder="Project Link"
                value={project.link}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
                className={inputClass}
              />
              <input
                type="url"
                placeholder="GitHub Link"
                value={project.github}
                onChange={(e) => updateProject(index, 'github', e.target.value)}
                className={inputClass}
              />
            </div>
            <button
              type="button"
              onClick={() => removeProject(index)}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Remove Project
            </button>
          </div>
        ))}
      </section>

      {/* Action Buttons */}
      {!hideActions && (
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600"
          >
            Save Resume
          </button>
        </div>
      )}
    </form>
  );
}
