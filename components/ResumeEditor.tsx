'use client';

import { useState } from 'react';
import { ResumeContent, Experience, Education, Project } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface ResumeEditorProps {
  initialContent?: ResumeContent;
  onSave: (content: ResumeContent) => void;
  onCancel: () => void;
}

export default function ResumeEditor({
  initialContent,
  onSave,
  onCancel,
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

  const updateContact = (field: string, value: string) => {
    setContent({
      ...content,
      contact: { ...content.contact, [field]: value },
    });
  };

  const addExperience = () => {
    setContent({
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
    });
  };

  const updateExperience = (index: number, field: string, value: any) => {
    const updated = [...content.experience];
    updated[index] = { ...updated[index], [field]: value };
    setContent({ ...content, experience: updated });
  };

  const removeExperience = (index: number) => {
    setContent({
      ...content,
      experience: content.experience.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    setContent({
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
    });
  };

  const updateEducation = (index: number, field: string, value: any) => {
    const updated = [...content.education];
    updated[index] = { ...updated[index], [field]: value };
    setContent({ ...content, education: updated });
  };

  const removeEducation = (index: number) => {
    setContent({
      ...content,
      education: content.education.filter((_, i) => i !== index),
    });
  };

  const addProject = () => {
    setContent({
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
    });
  };

  const updateProject = (index: number, field: string, value: any) => {
    const updated = [...content.projects];
    updated[index] = { ...updated[index], [field]: value };
    setContent({ ...content, projects: updated });
  };

  const removeProject = (index: number) => {
    setContent({
      ...content,
      projects: content.projects.filter((_, i) => i !== index),
    });
  };

  const updateSkills = (category: string, value: string) => {
    setContent({
      ...content,
      skills: {
        ...content.skills,
        [category]: value.split(',').map((s) => s.trim()).filter(Boolean),
      },
    });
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
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            required
          />
          <input
            type="email"
            placeholder="Email *"
            value={content.contact.email}
            onChange={(e) => updateContact('email', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={content.contact.phone}
            onChange={(e) => updateContact('phone', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <input
            type="text"
            placeholder="Location"
            value={content.contact.location}
            onChange={(e) => updateContact('location', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <input
            type="url"
            placeholder="LinkedIn URL"
            value={content.contact.linkedin}
            onChange={(e) => updateContact('linkedin', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={content.contact.github}
            onChange={(e) => updateContact('github', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <input
            type="url"
            placeholder="Website URL"
            value={content.contact.website}
            onChange={(e) => updateContact('website', e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 md:col-span-2"
          />
        </div>
      </section>

      {/* Summary */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Professional Summary</h3>
        <textarea
          placeholder="Write a brief professional summary..."
          value={content.summary}
          onChange={(e) => setContent({ ...content, summary: e.target.value })}
          className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 h-32 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          rows={4}
        />
      </section>

      {/* Skills */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Skills</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Technical Skills (comma-separated)"
            value={content.skills.technical?.join(', ') || ''}
            onChange={(e) => updateSkills('technical', e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Programming Languages (comma-separated)"
            value={content.skills.languages?.join(', ') || ''}
            onChange={(e) => updateSkills('languages', e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Frameworks (comma-separated)"
            value={content.skills.frameworks?.join(', ') || ''}
            onChange={(e) => updateSkills('frameworks', e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Tools (comma-separated)"
            value={content.skills.tools?.join(', ') || ''}
            onChange={(e) => updateSkills('tools', e.target.value)}
            className="w-full border rounded px-3 py-2"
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
                className="border rounded px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Position *"
                value={exp.position}
                onChange={(e) => updateExperience(index, 'position', e.target.value)}
                className="border rounded px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={exp.location}
                onChange={(e) => updateExperience(index, 'location', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Start Date (e.g., Jan 2020)"
                value={exp.startDate}
                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="End Date (e.g., Dec 2022)"
                value={exp.endDate}
                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                className="border rounded px-3 py-2"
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
              className="w-full border rounded px-3 py-2 mb-3"
              rows={4}
            />
            <input
              type="text"
              placeholder="Technologies (comma-separated)"
              value={exp.technologies?.join(', ') || ''}
              onChange={(e) =>
                updateExperience(
                  index,
                  'technologies',
                  e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                )
              }
              className="w-full border rounded px-3 py-2 mb-3"
            />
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
                className="border rounded px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Degree *"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="border rounded px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Field of Study"
                value={edu.field}
                onChange={(e) => updateEducation(index, 'field', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Location"
                value={edu.location}
                onChange={(e) => updateEducation(index, 'location', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Start Date"
                value={edu.startDate}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="End Date"
                value={edu.endDate}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                className="border rounded px-3 py-2"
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
                className="border rounded px-3 py-2"
                required
              />
              <textarea
                placeholder="Project Description"
                value={project.description}
                onChange={(e) => updateProject(index, 'description', e.target.value)}
                className="border rounded px-3 py-2"
                rows={3}
              />
              <input
                type="text"
                placeholder="Technologies (comma-separated)"
                value={project.technologies.join(', ')}
                onChange={(e) =>
                  updateProject(
                    index,
                    'technologies',
                    e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  )
                }
                className="border rounded px-3 py-2"
              />
              <input
                type="url"
                placeholder="Project Link"
                value={project.link}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
                className="border rounded px-3 py-2"
              />
              <input
                type="url"
                placeholder="GitHub Link"
                value={project.github}
                onChange={(e) => updateProject(index, 'github', e.target.value)}
                className="border rounded px-3 py-2"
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
    </form>
  );
}

