'use client';

import { WizardStep } from './types';
import { useEffect, useRef, useState } from 'react';
import DashboardLogo from '@/components/dashboard/DashboardLogo';
import { ResumeContent } from '@/lib/types';
import { DndContext, closestCenter, DragEndEvent, MouseSensor, TouchSensor, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface NavItem {
  id: string;
  label: string;
}

interface VerticalProgressTrackerProps {
  steps: WizardStep[];
  currentStepIndex: number;
  completedSteps: Set<number>;
  onStepClick?: (index: number) => void;
  content?: ResumeContent;
  selectedItemId?: string;
  onItemClick?: (stepIndex: number, itemId: string) => void;
  onAddItem?: (sectionType: 'experience' | 'education' | 'projects') => void;
  onReorderItems?: (sectionType: 'experience' | 'education' | 'projects', reorderedIds: string[]) => void;
}

// Sortable item component for nested items
interface SortableNavItemProps {
  item: NavItem;
  isActive: boolean;
  onClick: () => void;
}

function SortableNavItem({ item, isActive, onClick }: SortableNavItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <button
        onClick={onClick}
        className={`
          w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium
          transition-all duration-200
          ${
            isActive
              ? 'bg-purple-100/70 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
              : 'text-gray-600 dark:text-gray-400 hover:bg-purple-50/50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-300'
          }
        `}
        title={item.label}
      >
        <span
          {...listeners}
          className="cursor-grab active:cursor-grabbing flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
          </svg>
        </span>
        <span className="flex-1 text-left truncate">{item.label}</span>
      </button>
    </div>
  );
}

export default function VerticalProgressTracker({
  steps,
  currentStepIndex,
  completedSteps,
  onStepClick,
  content,
  selectedItemId,
  onItemClick,
  onAddItem,
  onReorderItems,
}: VerticalProgressTrackerProps) {
  const progress = ((completedSteps.size) / steps.length) * 100;
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [indicatorReady, setIndicatorReady] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['experience', 'education', 'projects']));
  const [activeDragSection, setActiveDragSection] = useState<'experience' | 'education' | 'projects' | null>(null);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    })
  );

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  // Handle drag end for reordering items
  const handleDragEnd = (event: DragEndEvent, sectionType: 'experience' | 'education' | 'projects') => {
    const { active, over } = event;
    setActiveDragSection(null);

    if (!over || active.id === over.id || !onReorderItems || !content) return;

    const items = sectionType === 'experience'
      ? content.experience
      : sectionType === 'education'
      ? content.education
      : content.projects;

    const oldIndex = items.findIndex(item => item.id === active.id);
    const newIndex = items.findIndex(item => item.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    // Create reordered array of IDs
    const reorderedIds = [...items.map(item => item.id)];
    const [movedId] = reorderedIds.splice(oldIndex, 1);
    reorderedIds.splice(newIndex, 0, movedId);

    onReorderItems(sectionType, reorderedIds);
  };

  // Build nested items for experience, education, and projects
  const getNestedItems = (stepId: string): NavItem[] => {
    if (!content) return [];

    switch (stepId) {
      case 'experience':
        return content.experience.map((exp, idx) => ({
          id: exp.id,
          label: exp.position || exp.company || `Position ${idx + 1}`,
        }));
      case 'education':
        return content.education.map((edu, idx) => ({
          id: edu.id,
          label: edu.degree || edu.institution || `Education ${idx + 1}`,
        }));
      case 'projects':
        return content.projects.map((proj, idx) => ({
          id: proj.id,
          label: proj.name || `Project ${idx + 1}`,
        }));
      default:
        return [];
    }
  };

  // Initialize indicator position on mount
  useEffect(() => {
    const currentStepElement = stepRefs.current[currentStepIndex];
    if (currentStepElement) {
      const parent = currentStepElement.parentElement?.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const stepRect = currentStepElement.getBoundingClientRect();

        setIndicatorStyle({
          top: stepRect.top - parentRect.top,
          height: stepRect.height,
        });
        setIndicatorReady(true);
      }
    }
  }, [currentStepIndex]);

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-white via-purple-50/30 to-white dark:from-gray-900 dark:via-purple-900/10 dark:to-gray-900 border-r border-purple-200/50 dark:border-purple-700/30 relative">
      {/* Gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-indigo-500 to-blue-500 opacity-60"></div>

      {/* Logo */}
      <div className="flex-shrink-0 flex justify-center items-center px-4 py-4 border-b border-purple-200/50 dark:border-purple-700/30">
        <DashboardLogo size="md" showText={true} />
      </div>

      {/* Progress Header */}
      <div className="px-4 py-3 border-b border-purple-200/50 dark:border-purple-700/30">
        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Vertical Step List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="relative space-y-1">
          {/* Animated Selection Indicator */}
          {indicatorReady && (
            <div
              className="absolute left-0 right-0 bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/40 dark:to-indigo-900/40 rounded-xl shadow-lg shadow-purple-500/10 dark:shadow-purple-500/5 pointer-events-none transition-all duration-500 ease-out"
              style={{
                transform: `translateY(${indicatorStyle.top}px)`,
                height: `${indicatorStyle.height}px`,
                opacity: 1,
              }}
            />
          )}

          {/* Active indicator - left border accent */}
          {indicatorReady && (
            <div
              className="absolute left-0 w-1 bg-gradient-to-b from-purple-500 via-indigo-500 to-blue-500 rounded-r-full shadow-lg shadow-purple-500/50 pointer-events-none transition-all duration-500 ease-out"
              style={{
                top: `${indicatorStyle.top + indicatorStyle.height / 2 - 16}px`,
                height: '32px',
                opacity: 1,
              }}
            />
          )}
          {steps.map((step, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStepIndex;
            const nestedItems = getNestedItems(step.id);
            const hasItems = nestedItems.length > 0;
            const isExpanded = expandedSections.has(step.id);
            const hasActiveChild = selectedItemId && nestedItems.some(item => item.id === selectedItemId);

            return (
              <div key={step.id} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-4 top-10 w-0.5 h-[calc(100%-2.5rem)]">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isCompleted
                          ? 'bg-success'
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    />
                  </div>
                )}

                {/* Step Button */}
                <button
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  onClick={() => {
                    if (hasItems) {
                      toggleSection(step.id);
                    } else {
                      onStepClick?.(index);
                    }
                  }}
                  className={`
                    relative w-full flex items-center gap-3 p-3 rounded-xl text-left group transition-all duration-300
                    ${isCompleted
                      ? 'hover:bg-success/10 dark:hover:bg-success/20 hover:border-success/50 border-2 border-transparent cursor-pointer hover:scale-[1.02] hover:shadow-md'
                      : 'border-2 border-transparent cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-200 dark:hover:border-purple-700/30 hover:scale-[1.02] hover:shadow-md'
                    }
                  `}
                  title={step.title}
                >
                  {/* Step Circle */}
                  <div
                    className={`
                      relative flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300
                      ${isCurrent || hasActiveChild
                        ? 'border-purple-500 bg-purple-500 text-white shadow-md'
                        : isCompleted
                        ? 'border-success bg-success text-white group-hover:scale-110 group-hover:shadow-lg'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500 group-hover:border-purple-500 group-hover:text-purple-500 group-hover:scale-110'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.icon
                    )}
                  </div>

                  {/* Step Info */}
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold transition-colors duration-300 ${
                      isCurrent || hasActiveChild
                        ? 'text-purple-700 dark:text-purple-300'
                        : isCompleted
                        ? 'text-gray-900 dark:text-gray-100 group-hover:text-success'
                        : 'text-gray-500 dark:text-gray-400 group-hover:text-purple-700 dark:group-hover:text-purple-300'
                    }`}>
                      {step.title}
                      {step.optional && (
                        <span className="ml-1.5 text-xs font-normal text-gray-400 dark:text-gray-500">
                          (optional)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expand/Collapse Icon for sections with items */}
                  {hasItems && (
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </button>

                {/* Nested Items */}
                {(step.id === 'experience' || step.id === 'education' || step.id === 'projects') && isExpanded && (
                  <div className="ml-8 mt-1 space-y-0.5">
                    {hasItems ? (
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={(event) => handleDragEnd(event, step.id as 'experience' | 'education' | 'projects')}
                        onDragStart={() => setActiveDragSection(step.id as 'experience' | 'education' | 'projects')}
                      >
                        <SortableContext
                          items={nestedItems.map(item => item.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          {nestedItems.map((item) => {
                            const isItemActive = selectedItemId === item.id;
                            return (
                              <SortableNavItem
                                key={item.id}
                                item={item}
                                isActive={isItemActive}
                                onClick={() => onItemClick?.(index, item.id)}
                              />
                            );
                          })}
                        </SortableContext>
                      </DndContext>
                    ) : null}

                    {/* Add Item Button - only show when there are already items */}
                    {onAddItem && hasItems && (
                      <button
                        onClick={() => onAddItem(step.id as 'experience' | 'education' | 'projects')}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 border border-dashed border-purple-300 dark:border-purple-700"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                        Add
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

