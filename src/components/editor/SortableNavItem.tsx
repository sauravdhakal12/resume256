'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface SortableNavItemProps {
  id: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function SortableNavItem({
  id,
  label,
  isActive,
  onClick,
}: SortableNavItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform ? { ...transform, x: 0 } : null),
    transition: isDragging ? 'none' : transition,
  };

  return (
    <button
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      type="button"
      className={`
        group relative flex items-center gap-2 w-full rounded-lg text-xs font-normal
        transition-all duration-200 cursor-grab active:cursor-grabbing
        ${isDragging ? 'opacity-50 z-50' : ''}
        ${
          isActive
            ? 'bg-purple-100/70 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
            : 'text-gray-600 dark:text-gray-400 hover:bg-purple-50/50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-300'
        }
      `}
      title={label}
      {...attributes}
      {...listeners}
    >
      {/* Drag Handle - Always visible */}
      <div
        className="text-gray-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors flex-shrink-0 pl-1"
        aria-label="Drag to reorder"
      >
        <GripVertical className="w-3 h-3" />
      </div>

      {/* Content */}
      <span className="flex-1 text-left px-3 py-2 truncate">
        {label}
      </span>
    </button>
  );
}

