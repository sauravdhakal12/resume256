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
            ? 'bg-brand-accent/10 dark:bg-brand-accent-hover/30 text-brand-accent-hover dark:text-brand-accent-light'
            : 'text-gray-600 dark:text-gray-400 hover:bg-brand-accent/5 dark:hover:bg-brand-accent-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light'
        }
      `}
      title={label}
      {...attributes}
      {...listeners}
    >
      {/* Drag Handle - Always visible */}
      <div
        className="text-gray-400 hover:text-brand-accent dark:hover:text-brand-accent-light transition-colors flex-shrink-0 pl-1"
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

