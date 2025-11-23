'use client';

import { useState, useEffect, useCallback } from 'react';
import { StepComponentProps } from '../types';
import StepWrapper from '../StepWrapper';
import { Input } from '@/components/ui';
import DatePicker from '@/components/common/DatePicker';
import BulletPointEditor from '@/components/editor/BulletPointEditor';
import { Education } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { DndContext, closestCenter, DragEndEvent, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableEducationListItem from './SortableEducationListItem';

export default function EducationStep({
  content,
  onUpdate,
  onNext,
  onBack,
  isFirst,
  isLast,
  tipsOpen,
  setTipsOpen,
}: StepComponentProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 0,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    })
  );

  const moveEducation = useCallback((index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= content.education.length) return;

    const updated = [...content.education];
    [updated[index], updated[targetIndex]] = [updated[targetIndex], updated[index]];

    onUpdate({ ...content, education: updated });

    // Update selected index to follow the moved item
    if (selectedIndex === index) {
      setSelectedIndex(targetIndex);
    } else if (selectedIndex === targetIndex) {
      setSelectedIndex(index);
    }
  }, [content, onUpdate, selectedIndex]);

  // Keyboard shortcuts for reordering
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && content.education.length > 1) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          moveEducation(selectedIndex, 'up');
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          moveEducation(selectedIndex, 'down');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, content.education.length, moveEducation]);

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
    setSelectedIndex(content.education.length);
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
    if (selectedIndex >= content.education.length - 1) {
      setSelectedIndex(Math.max(0, content.education.length - 2));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = content.education.findIndex(edu => edu.id === active.id);
      const newIndex = content.education.findIndex(edu => edu.id === over.id);
      
      const reordered = arrayMove(content.education, oldIndex, newIndex);
      onUpdate({ ...content, education: reordered });
      
      // Update selected index to follow the moved item
      if (selectedIndex === oldIndex) {
        setSelectedIndex(newIndex);
      } else if (selectedIndex >= Math.min(oldIndex, newIndex) && selectedIndex <= Math.max(oldIndex, newIndex)) {
        // Adjust indices for items in between
        if (oldIndex < newIndex && selectedIndex > oldIndex && selectedIndex <= newIndex) {
          setSelectedIndex(selectedIndex - 1);
        } else if (oldIndex > newIndex && selectedIndex >= newIndex && selectedIndex < oldIndex) {
          setSelectedIndex(selectedIndex + 1);
        }
      }
    }
  };

  const _updateEducationAchievements = (eduIndex: number, achievements: string[]) => {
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
      tipsOpen={tipsOpen}
      setTipsOpen={setTipsOpen}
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
              Add your degrees, certifications, or relevant educational background. Drag to reorder or use the arrow buttons.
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
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar - Education List */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    Education ({content.education.length})
                  </h4>
                </div>
                
                <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  <SortableContext
                    items={content.education.map(edu => edu.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {content.education.map((edu, index) => (
                      <SortableEducationListItem
                        key={edu.id}
                        education={edu}
                        index={index}
                        isSelected={selectedIndex === index}
                        onSelect={() => setSelectedIndex(index)}
                        onMoveUp={() => moveEducation(index, 'up')}
                        onMoveDown={() => moveEducation(index, 'down')}
                        canMoveUp={index > 0}
                        canMoveDown={index < content.education.length - 1}
                        totalCount={content.education.length}
                      />
                    ))}
                  </SortableContext>
                </div>

                {/* Add Another Button */}
                <button
                  type="button"
                  onClick={addEducation}
                  className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Education
                </button>
              </div>

              {/* Right Panel - Selected Education Form */}
              <div className="lg:col-span-8">
                {content.education[selectedIndex] && (
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 p-6 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                          {selectedIndex + 1}
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                          Edit Education
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEducation(selectedIndex)}
                        className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2"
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
                        value={content.education[selectedIndex].institution}
                        onChange={(e) => updateEducation(selectedIndex, 'institution', e.target.value)}
                        fullWidth
                        required
                      />
                      <Input
                        type="text"
                        placeholder="Degree *"
                        value={content.education[selectedIndex].degree}
                        onChange={(e) => updateEducation(selectedIndex, 'degree', e.target.value)}
                        fullWidth
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        placeholder="Field of Study"
                        value={content.education[selectedIndex].field || ''}
                        onChange={(e) => updateEducation(selectedIndex, 'field', e.target.value)}
                        fullWidth
                      />
                      <Input
                        type="text"
                        placeholder="Location"
                        value={content.education[selectedIndex].location || ''}
                        onChange={(e) => updateEducation(selectedIndex, 'location', e.target.value)}
                        fullWidth
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Start Date
                        </label>
                        <DatePicker
                          value={content.education[selectedIndex].startDate}
                          onChange={(value) => updateEducation(selectedIndex, 'startDate', value)}
                          placeholder="Start Date"
                          maxDate={content.education[selectedIndex].endDate || undefined}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          End Date
                        </label>
                        <DatePicker
                          value={content.education[selectedIndex].endDate || ''}
                          onChange={(value) => updateEducation(selectedIndex, 'endDate', value)}
                          placeholder="End Date"
                          minDate={content.education[selectedIndex].startDate || undefined}
                        />
                      </div>
                    </div>

                    <Input
                      type="text"
                      placeholder="GPA (optional)"
                      value={content.education[selectedIndex].gpa || ''}
                      onChange={(e) => updateEducation(selectedIndex, 'gpa', e.target.value)}
                      fullWidth
                    />

                    <BulletPointEditor
                      label="Key Achievements & Honors"
                      placeholder="Add relevant coursework, honors, awards, or achievements..."
                      bullets={content.education[selectedIndex].achievements || []}
                      onChange={(achievements) => updateEducation(selectedIndex, 'achievements', achievements)}
                      maxBullets={5}
                    />
                  </div>
                )}
              </div>
            </div>
          </DndContext>
        )}
      </div>
    </StepWrapper>
  );
}

