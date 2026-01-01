'use client';

import { useState, useEffect } from 'react';
import { ResumeContent, Experience, Education, Project, ResumeTheme, ProfilePhoto } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import DatePicker from '@/components/ui/forms/DatePicker';
import { Input, Textarea } from '@/components/ui';
import BulletPointEditor from './form-controls/BulletPointEditor';
import ProfilePhotoUploader from './form-controls/ProfilePhotoUploader';
import { Feature, isFeatureEnabled } from '@/lib/config/features';
import { templateSupportsProfilePhoto } from '@/features/resume/utils/template-metadata';

interface ResumeEditorProps {
  initialContent?: ResumeContent;
  onSave: (content: ResumeContent) => void;
  onCancel: () => void;
  onChange?: (content: ResumeContent) => void;
  hideActions?: boolean;
  theme?: ResumeTheme; // Current template theme for feature detection
}

interface SkillInputProps {
  label: string;
  placeholder: string;
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (index: number) => void;
  colorClass: string;
  showHelp?: boolean; // Optional prop to show help text
}

/**
 * Premium skill input component with tag-based UI
 */
function SkillInput({ label, placeholder, skills, onAdd, onRemove, colorClass, showHelp = false }: SkillInputProps) {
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
      <label className="block text-sm font-bold text-foreground mb-3">
        {label}
      </label>
      {skills.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className={`group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-normal border-2 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105 ${colorClass}`}
            >
              <span>{skill}</span>
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="hover:bg-foreground/20 rounded-full p-1 transition-all duration-200 hover:scale-110"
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

export default function ResumeEditor({
  initialContent,
  onSave,
  onCancel,
  onChange,
  hideActions = false,
  theme = 'professional',
}: ResumeEditorProps) {
  // Check if profile photo feature is enabled and template supports it
  const showProfilePhotoUploader = isFeatureEnabled(Feature.PROFILE_PHOTO) &&
    templateSupportsProfilePhoto(theme);

  const [content, setContent] = useState<ResumeContent>(
    initialContent || {
      contact: {
        name: '',
        title: '',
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

  // Sync internal state with initialContent prop changes
  useEffect(() => {
    if (initialContent) {
      setContent(initialContent);
    }
  }, [initialContent]);

  // Note: Using Input and Textarea components from ui library for consistent styling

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

  const updateProfilePhoto = (photo: ProfilePhoto | undefined) => {
    const newContent = {
      ...content,
      contact: { ...content.contact, profilePhoto: photo },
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

  const _addEducationAchievement = (eduIndex: number, achievement: string) => {
    const trimmedAchievement = achievement.trim();
    if (!trimmedAchievement) return;

    const education = content.education[eduIndex];
    const currentAchievements = education.achievements || [];

    const newContent = {
      ...content,
      education: content.education.map((edu, i) =>
        i === eduIndex
          ? { ...edu, achievements: [...currentAchievements, trimmedAchievement] }
          : edu
      ),
    };
    updateContent(newContent);
  };

  const updateEducationAchievements = (eduIndex: number, achievements: string[]) => {
    const newContent = {
      ...content,
      education: content.education.map((edu, i) =>
        i === eduIndex
          ? { ...edu, achievements }
          : edu
      ),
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

  const updateProjectHighlights = (projIndex: number, highlights: string[]) => {
    const newContent = {
      ...content,
      projects: content.projects.map((proj, i) =>
        i === projIndex
          ? { ...proj, highlights }
          : proj
      ),
    };
    updateContent(newContent);
  };

  const _updateSkills = (category: string, value: string) => {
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
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Premium Contact Information Section */}
      <section id="contact" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-foreground">Contact Information</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="text"
            placeholder="Full Name *"
            value={content.contact.name}
            onChange={(e) => updateContact('name', e.target.value)}
            fullWidth
            required
          />
          <Input
            type="text"
            placeholder="Professional Title (e.g., Senior Software Engineer)"
            value={content.contact.title || ''}
            onChange={(e) => updateContact('title', e.target.value)}
            fullWidth
          />
          <Input
            type="email"
            placeholder="your.email@example.com"
            value={content.contact.email}
            onChange={(e) => updateContact('email', e.target.value)}
            fullWidth
            required
          />
          <Input
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={content.contact.phone}
            onChange={(e) => updateContact('phone', e.target.value)}
            fullWidth
          />
          <Input
            type="text"
            placeholder="Location"
            value={content.contact.location}
            onChange={(e) => updateContact('location', e.target.value)}
            fullWidth
          />
          <Input
            type="url"
            placeholder="linkedin.com/in/yourname"
            value={content.contact.linkedin}
            onChange={(e) => updateContact('linkedin', e.target.value)}
            fullWidth
          />
          <Input
            type="url"
            placeholder="github.com/yourname"
            value={content.contact.github}
            onChange={(e) => updateContact('github', e.target.value)}
            fullWidth
          />
          <Input
            type="url"
            placeholder="yourwebsite.com"
            value={content.contact.website}
            onChange={(e) => updateContact('website', e.target.value)}
            fullWidth
            className="md:col-span-2"
          />
          <div className="md:col-span-2">
            <Input
              type="url"
              placeholder="Video Introduction URL (e.g., https://youtube.com/watch?v=...)"
              value={content.contact.videoUrl || ''}
              onChange={(e) => updateContact('videoUrl', e.target.value)}
              fullWidth
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Optional: Add a video introduction from YouTube, Vimeo, Loom, or a direct link
            </p>
          </div>
        </div>

        {/* Profile Photo Uploader - only shown for supported templates */}
        {showProfilePhotoUploader && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <ProfilePhotoUploader
              photo={content.contact.profilePhoto}
              theme={theme}
              onPhotoChange={updateProfilePhoto}
            />
          </div>
        )}
      </section>

      {/* Premium Summary Section */}
      <section id="summary" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-foreground">Professional Summary</h3>
        </div>
        <Textarea
          placeholder="Write a brief professional summary that highlights your key strengths and experience..."
          value={content.summary}
          onChange={(e) => updateContent({ ...content, summary: e.target.value })}
          rows={4}
          fullWidth
        />
      </section>

      {/* Premium Skills Section */}
      <section id="skills" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-foreground">Skills</h3>
        </div>
        <div className="space-y-5">
          <SkillInput
            label="Technical Skills"
            placeholder="Type a skill and press Enter (e.g., System Design)"
            skills={content.skills.technical || []}
            onAdd={(skill) => addSkill('technical', skill)}
            onRemove={(index) => removeSkill('technical', index)}
            colorClass="bg-brand-primary/10 dark:bg-brand-primary-hover/50 text-brand-primary-hover dark:text-brand-primary/20 border-brand-primary/30 dark:border-brand-primary-hover"
            showHelp={true}
          />
          <SkillInput
            label="Programming Languages"
            placeholder="Type a language and press Enter (e.g., JavaScript)"
            skills={content.skills.languages || []}
            onAdd={(skill) => addSkill('languages', skill)}
            onRemove={(index) => removeSkill('languages', index)}
            colorClass="bg-success/10 dark:bg-success-hover/50 text-success-hover dark:text-success/20 border-success/30 dark:border-success-hover"
          />
          <SkillInput
            label="Frameworks & Libraries"
            placeholder="Type a framework and press Enter (e.g., React)"
            skills={content.skills.frameworks || []}
            onAdd={(skill) => addSkill('frameworks', skill)}
            onRemove={(index) => removeSkill('frameworks', index)}
            colorClass="bg-brand-accent/10 dark:bg-brand-accent-hover/50 text-brand-accent-hover dark:text-brand-accent/20 border-brand-accent-light dark:border-brand-accent-hover"
          />
          <SkillInput
            label="Tools & Technologies"
            placeholder="Type a tool and press Enter (e.g., Docker)"
            skills={content.skills.tools || []}
            onAdd={(skill) => addSkill('tools', skill)}
            onRemove={(index) => removeSkill('tools', index)}
            colorClass="bg-warning/10 dark:bg-warning-hover/50 text-warning-hover dark:text-warning/20 border-warning/30 dark:border-warning-hover"
          />
        </div>
      </section>

      {/* Premium Experience Section */}
      <section id="experience" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-foreground">Work Experience</h3>
          </div>
          <button
            type="button"
            onClick={addExperience}
            className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
            aria-label="Add Experience"
            title="Add Experience"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        {content.experience.map((exp, index) => (
          <div
            key={exp.id}
            id={`experience-${exp.id}`}
            className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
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
            <div className="mb-4">
              <Input
                type="text"
                placeholder="Location"
                value={exp.location}
                onChange={(e) => updateExperience(index, 'location', e.target.value)}
                fullWidth
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  Start Date
                </label>
                <DatePicker
                  value={exp.startDate}
                  onChange={(value) => updateExperience(index, 'startDate', value)}
                  placeholder="Start Date"
                  maxDate={exp.endDate || undefined}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  End Date
                </label>
                <DatePicker
                  value={exp.endDate || ''}
                  onChange={(value) => updateExperience(index, 'endDate', value)}
                  placeholder="End Date"
                  disabled={exp.current}
                  minDate={exp.startDate || undefined}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                  className="w-5 h-5 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-brand-accent-hover focus:ring-2 focus:ring-brand-accent transition-all duration-200"
                />
                <span className="text-sm font-bold text-foreground">Current Position</span>
              </label>
            </div>
            <BulletPointEditor
              label="Key Achievements & Responsibilities"
              placeholder="Describe your accomplishments, responsibilities, and impact in this role..."
              bullets={exp.description.filter(d => d.trim())}
              onChange={(bullets) => updateExperience(index, 'description', bullets)}
              maxBullets={5}
            />
            <div className="mb-4">
              <SkillInput
                label="Technologies Used"
                placeholder="Type a technology and press Enter (e.g., React)"
                skills={exp.technologies || []}
                onAdd={(tech) => addExperienceTechnology(index, tech)}
                onRemove={(techIndex) => removeExperienceTechnology(index, techIndex)}
                colorClass="bg-info/10 dark:bg-info/50 text-info dark:text-info/20 border-info/30 dark:border-info"
              />
            </div>
            <div className="mb-4 p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50/50 dark:bg-gray-700/20">
              <div className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Additional Details (Optional)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="url"
                  placeholder="Contract With URL (e.g., https://client.com)"
                  value={exp.companyUrl || ''}
                  onChange={(e) => updateExperience(index, 'companyUrl', e.target.value)}
                  fullWidth
                />
                <Input
                  type="number"
                  placeholder="Team Size (e.g., 10)"
                  value={exp.teamSize?.toString() || ''}
                  onChange={(e) => updateExperience(index, 'teamSize', e.target.value ? parseInt(e.target.value) : undefined)}
                  fullWidth
                  min="1"
                />
                <Input
                  type="text"
                  placeholder="App/Project Size (e.g., 200 screens)"
                  value={exp.appSize || ''}
                  onChange={(e) => updateExperience(index, 'appSize', e.target.value)}
                  fullWidth
                />
                <Input
                  type="url"
                  placeholder="Project URL (e.g., https://project.com)"
                  value={exp.projectUrl || ''}
                  onChange={(e) => updateExperience(index, 'projectUrl', e.target.value)}
                  fullWidth
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeExperience(index)}
              className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Remove Experience
            </button>
          </div>
        ))}
      </section>

      {/* Premium Education Section */}
      <section id="education" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-foreground">Education</h3>
          </div>
          <button
            type="button"
            onClick={addEducation}
            className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
            aria-label="Add Education"
            title="Add Education"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        {content.education.map((edu, index) => (
          <div
            key={edu.id}
            id={`education-${edu.id}`}
            className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                type="text"
                placeholder="Institution *"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                fullWidth
                required
              />
              <Input
                type="text"
                placeholder="Degree *"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                fullWidth
                required
              />
              <Input
                type="text"
                placeholder="Field of Study"
                value={edu.field}
                onChange={(e) => updateEducation(index, 'field', e.target.value)}
                fullWidth
              />
              <Input
                type="text"
                placeholder="Location"
                value={edu.location}
                onChange={(e) => updateEducation(index, 'location', e.target.value)}
                fullWidth
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  Start Date
                </label>
                <DatePicker
                  value={edu.startDate}
                  onChange={(value) => updateEducation(index, 'startDate', value)}
                  placeholder="Start Date"
                  maxDate={edu.endDate || undefined}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  End Date
                </label>
                <DatePicker
                  value={edu.endDate || ''}
                  onChange={(value) => updateEducation(index, 'endDate', value)}
                  placeholder="End Date"
                  minDate={edu.startDate || undefined}
                />
              </div>
            </div>
            <div className="mb-4">
              <Input
                type="text"
                placeholder="GPA (optional)"
                value={edu.gpa || ''}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                fullWidth
              />
            </div>
            <div className="mb-4">
              <BulletPointEditor
                label="Key Achievements & Honors"
                placeholder="Add relevant coursework, honors, awards, or achievements..."
                bullets={edu.achievements || []}
                onChange={(achievements) => updateEducationAchievements(index, achievements)}
                maxBullets={5}
              />
            </div>
            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Remove Education
            </button>
          </div>
        ))}
      </section>

      {/* Premium Projects Section */}
      <section id="projects" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-foreground">Projects</h3>
          </div>
          <button
            type="button"
            onClick={addProject}
            className="group relative w-10 h-10 bg-gradient-to-r from-success-hover to-brand-tertiary-hover hover:from-success-hover hover:to-brand-tertiary-hover text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center overflow-hidden hover:scale-110"
            aria-label="Add Project"
            title="Add Project"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        {content.projects.map((project, index) => (
          <div
            key={project.id}
            id={`project-${project.id}`}
            className="mb-5 p-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-700/30 dark:to-gray-800/30 backdrop-blur-sm hover:shadow-md transition-all duration-300 scroll-mt-6"
          >
            <div className="grid grid-cols-1 gap-4 mb-4">
              <Input
                type="text"
                placeholder="Project Name *"
                value={project.name}
                onChange={(e) => updateProject(index, 'name', e.target.value)}
                fullWidth
                required
              />
              <Textarea
                placeholder="Project Description"
                value={project.description}
                onChange={(e) => updateProject(index, 'description', e.target.value)}
                rows={3}
                fullWidth
              />
              <div>
                <SkillInput
                  label="Technologies Used"
                  placeholder="Type a technology and press Enter (e.g., React)"
                  skills={project.technologies || []}
                  onAdd={(tech) => addProjectTechnology(index, tech)}
                  onRemove={(techIndex) => removeProjectTechnology(index, techIndex)}
                  colorClass="bg-info/10 dark:bg-info/50 text-info dark:text-info/20 border-info/30 dark:border-info"
                />
              </div>
              <div>
                <BulletPointEditor
                  label="Key Highlights & Impact"
                  placeholder="Add key features, results, or impact of this project..."
                  bullets={project.highlights || []}
                  onChange={(highlights) => updateProjectHighlights(index, highlights)}
                  maxBullets={5}
                />
              </div>
              <Input
                type="url"
                placeholder="Project Link (optional)"
                value={project.link}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
                fullWidth
              />
              <Input
                type="url"
                placeholder="GitHub Link (optional)"
                value={project.github}
                onChange={(e) => updateProject(index, 'github', e.target.value)}
                fullWidth
              />
            </div>
            <button
              type="button"
              onClick={() => removeProject(index)}
              className="group inline-flex items-center gap-2 text-sm font-bold text-danger-hover hover:text-danger-hover dark:text-danger dark:hover:text-danger/30 transition-colors duration-200"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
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
            className="px-6 py-2 border border-border rounded-md text-foreground hover:bg-surface"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-brand-primary-hover dark:bg-brand-primary-hover text-white rounded-md hover:bg-brand-primary-hover dark:hover:bg-brand-primary-hover"
          >
            Save Resume
          </button>
        </div>
      )}
    </form>
  );
}
