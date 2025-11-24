'use client';

import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input } from '@/components/ui';
import DatePicker from '@/components/common/DatePicker';
import BulletPointEditor from '@/components/editor/BulletPointEditor';
import { Education } from '@/lib/types';

export default function EducationStep({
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
  // Use selectedItemId to determine which education to show
  const selectedIndex = selectedItemId
    ? content.education.findIndex(edu => edu.id === selectedItemId)
    : 0;

  // If selectedItemId is provided but not found, or if there are no education entries, use 0
  const effectiveIndex = selectedIndex >= 0 ? selectedIndex : 0;

  // Note: Drag-and-drop reordering and adding items is now handled in the VerticalProgressTracker sidebar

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
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary shadow-lg">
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
              Add your degrees, certifications, or relevant educational background. Use the sidebar to add or reorder entries.
            </p>
          </div>
        </div>

        {/* Education Content */}
        {content.education.length === 0 ? (
          <div className="text-center py-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-6">No education added yet</p>
            {onAddItem && (
              <button
                onClick={() => onAddItem('education')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Education
              </button>
            )}
          </div>
        ) : (
          <div>
            {/* Full-width Education Form */}
            {content.education[effectiveIndex] && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 p-6 space-y-4">
                {/* Remove button at the top */}
                <div className="flex justify-start mb-2">
                  <button
                    type="button"
                    onClick={() => removeEducation(effectiveIndex)}
                    className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2 transition-colors"
                    title="Remove this education entry"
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
                    placeholder="Institution *"
                    value={content.education[effectiveIndex].institution}
                    onChange={(e) => updateEducation(effectiveIndex, 'institution', e.target.value)}
                    fullWidth
                    required
                  />
                  <Input
                    type="text"
                    placeholder="Degree *"
                    value={content.education[effectiveIndex].degree}
                    onChange={(e) => updateEducation(effectiveIndex, 'degree', e.target.value)}
                    fullWidth
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    placeholder="Field of Study"
                    value={content.education[effectiveIndex].field || ''}
                    onChange={(e) => updateEducation(effectiveIndex, 'field', e.target.value)}
                    fullWidth
                  />
                  <Input
                    type="text"
                    placeholder="Location"
                    value={content.education[effectiveIndex].location || ''}
                    onChange={(e) => updateEducation(effectiveIndex, 'location', e.target.value)}
                    fullWidth
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Start Date
                    </label>
                    <DatePicker
                      value={content.education[effectiveIndex].startDate}
                      onChange={(value) => updateEducation(effectiveIndex, 'startDate', value)}
                      placeholder="Start Date"
                      maxDate={content.education[effectiveIndex].endDate || undefined}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      End Date
                    </label>
                    <DatePicker
                      value={content.education[effectiveIndex].endDate || ''}
                      onChange={(value) => updateEducation(effectiveIndex, 'endDate', value)}
                      placeholder="End Date"
                      minDate={content.education[effectiveIndex].startDate || undefined}
                    />
                  </div>
                </div>

                <Input
                  type="text"
                  placeholder="GPA (optional)"
                  value={content.education[effectiveIndex].gpa || ''}
                  onChange={(e) => updateEducation(effectiveIndex, 'gpa', e.target.value)}
                  fullWidth
                />

                <BulletPointEditor
                  label="Key Achievements & Honors"
                  placeholder="Add relevant coursework, honors, awards, or achievements..."
                  bullets={content.education[effectiveIndex].achievements || []}
                  onChange={(achievements) => updateEducation(effectiveIndex, 'achievements', achievements)}
                  maxBullets={5}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </StepWrapper>
  );
}

