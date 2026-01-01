'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import { Education } from '@/lib/types';

interface SortableEducationListItemProps {
  education: Education;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  totalCount: number;
}

export default function SortableEducationListItem({
  education,
  index,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: SortableEducationListItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: education.id });

  const style = {
    transform: CSS.Transform.toString(transform ? { ...transform, x: 0 } : null),
    transition: isDragging ? 'none' : transition,
  };

  return (
    <button
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      type="button"
      className={`
        group relative flex items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 w-full text-left
        ${isDragging ? 'opacity-50 z-50' : ''}
        ${isSelected
          ? 'bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 dark:from-brand-primary-hover/20 dark:to-brand-accent-hover/20 border-brand-primary-light dark:border-brand-primary-hover shadow-md'
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-brand-primary/20 dark:hover:border-brand-primary-hover'
        }
      `}
    >
      {/* Drag Handle */}
      <div
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-brand-primary dark:hover:text-brand-primary-light transition-colors flex-shrink-0"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical className="w-5 h-5" />
      </div>

      {/* Badge */}
      <div className={`
        flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold
        ${isSelected
          ? 'bg-gradient-to-br from-brand-primary to-brand-accent-hover text-white shadow-md'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
        }
      `}>
        {index + 1}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="font-bold text-sm text-gray-900 dark:text-gray-100 truncate">
          {education.degree || 'Untitled Degree'}
          {education.field && ` in ${education.field}`}
        </div>
        <div className="text-xs text-gray-600 dark:text-gray-400 truncate">
          {education.institution || 'Institution name'}
        </div>
        {education.startDate && (
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
            {education.startDate} - {education.endDate || 'End'}
          </div>
        )}
      </div>

      {/* Reorder Buttons */}
      <div className="flex-shrink-0 flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (canMoveUp) onMoveUp?.();
          }}
          className={`p-1 rounded hover:bg-brand-primary/10 dark:hover:bg-brand-primary-hover/30 text-gray-500 hover:text-brand-primary-hover dark:hover:text-brand-primary-light transition-colors ${
            !canMoveUp ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
          }`}
          aria-label="Move up"
          title="Move up (Ctrl+↑)"
        >
          <ChevronUp className="w-4 h-4" />
        </div>
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (canMoveDown) onMoveDown?.();
          }}
          className={`p-1 rounded hover:bg-brand-primary/10 dark:hover:bg-brand-primary-hover/30 text-gray-500 hover:text-brand-primary-hover dark:hover:text-brand-primary-light transition-colors ${
            !canMoveDown ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
          }`}
          aria-label="Move down"
          title="Move down (Ctrl+↓)"
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </button>
  );
}
