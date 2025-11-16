'use client';

import { useState } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input } from '@/components/ui';
import DatePicker from '@/components/DatePicker';
import BulletPointEditor from '@/components/BulletPointEditor';
import { Education } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export default function EducationStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
}: StepComponentProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const addEducation = () => {
    const newEdu: Education = {
      id: uuidv4(),
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      achievements: [],
    };
    onUpdate({
      ...content,
      education: [...content.education, newEdu],
    });
    setExpandedIndex(content.education.length);
  };

  const updateEducation = <K extends keyof Education>(index: number, field: K, value: Education[K]) => {
    const updated = [...content.education];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...content, education: updated });
  };

  const removeEducation = (index: number) => {
    onUpdate({
      ...content,
      education: content.education.filter((_, i) => i !== index),
    });
    if (expandedIndex >= content.education.length - 1) {
      setExpandedIndex(Math.max(0, content.education.length - 2));
    }
  };

  const updateEducationAchievements = (eduIndex: number, achievements: string[]) => {
    updateEducation(eduIndex, 'achievements', achievements);
  };

  const hasValidEducation = content.education.some(
    edu => edu.institution.trim() !== '' && edu.degree.trim() !== ''
  );

  return (
    <StepWrapper
      onNext={onNext}
      onBack={onBack}
      isFirst={isFirst}
      isLast={isLast}
      nextDisabled={!hasValidEducation}
      showSkip={content.education.length === 0}
      onSkip={onNext}
      stepId="education"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              Your education
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Add your degrees, certifications, or relevant educational background.
            </p>
          </div>
        </div>

        {/* Education List */}
        {content.education.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-4">No education added yet</p>
            <button
              type="button"
              onClick={addEducation}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Education
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {content.education.map((edu, index) => (
              <div
                key={edu.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
              >
                {/* Education Header */}
                <button
                  type="button"
                  onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-gray-100">
                        {edu.degree || 'Degree'} {edu.field && `in ${edu.field}`}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {edu.institution || 'Institution'}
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

                {/* Education Form */}
                {expandedIndex === index && (
                  <div className="px-6 pb-6 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        placeholder="Field of Study"
                        value={edu.field || ''}
                        onChange={(e) => updateEducation(index, 'field', e.target.value)}
                        fullWidth
                      />
                      <Input
                        type="text"
                        placeholder="Location"
                        value={edu.location || ''}
                        onChange={(e) => updateEducation(index, 'location', e.target.value)}
                        fullWidth
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Start Date
                        </label>
                        <DatePicker
                          value={edu.startDate}
                          onChange={(value) => updateEducation(index, 'startDate', value)}
                          placeholder="Start Date"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          End Date
                        </label>
                        <DatePicker
                          value={edu.endDate || ''}
                          onChange={(value) => updateEducation(index, 'endDate', value)}
                          placeholder="End Date"
                        />
                      </div>
                    </div>

                    <Input
                      type="text"
                      placeholder="GPA (optional)"
                      value={edu.gpa || ''}
                      onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                      fullWidth
                    />

                    <BulletPointEditor
                      label="Key Achievements & Honors"
                      placeholder="Add relevant coursework, honors, awards, or achievements..."
                      bullets={edu.achievements || []}
                      onChange={(achievements) => updateEducationAchievements(index, achievements)}
                      maxBullets={6}
                    />

                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove this education
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Add Another Button */}
            <button
              type="button"
              onClick={addEducation}
              className="w-full py-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Another Degree
            </button>
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

