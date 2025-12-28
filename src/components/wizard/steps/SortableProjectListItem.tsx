'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import { Project } from '@/lib/types';

interface SortableProjectListItemProps {
  project: Project;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  totalCount: number;
}

export default function SortableProjectListItem({
  project,
  index,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: SortableProjectListItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.id });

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
          ? 'bg-gradient-to-r from-brand-quaternary/5 to-danger/5 dark:from-brand-quaternary-hover/20 dark:to-danger-hover/20 border-brand-quaternary/30 dark:border-brand-quaternary-hover shadow-md'
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-brand-quaternary/20 dark:hover:border-brand-quaternary-hover'
        }
      `}
    >
      {/* Drag Handle */}
      <div
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-brand-quaternary dark:hover:text-brand-quaternary transition-colors flex-shrink-0"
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
          ? 'bg-gradient-to-br from-brand-quaternary to-danger-hover text-white shadow-md'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
        }
      `}>
        {index + 1}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="font-bold text-sm text-gray-900 dark:text-gray-100 truncate">
          {project.name || 'Untitled Project'}
        </div>
        <div className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
          {project.description || 'Add a description'}
        </div>
        {project.technologies && project.technologies.length > 0 && (
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5 truncate">
            {project.technologies.slice(0, 3).join(', ')}
            {project.technologies.length > 3 && ` +${project.technologies.length - 3}`}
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
          className={`p-1 rounded hover:bg-brand-quaternary/10 dark:hover:bg-brand-quaternary-hover/30 text-gray-500 hover:text-brand-quaternary-hover dark:hover:text-brand-quaternary transition-colors ${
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
          className={`p-1 rounded hover:bg-brand-quaternary/10 dark:hover:bg-brand-quaternary-hover/30 text-gray-500 hover:text-brand-quaternary-hover dark:hover:text-brand-quaternary transition-colors ${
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
