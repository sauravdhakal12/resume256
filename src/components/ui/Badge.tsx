import React from 'react';
import type { BadgeVariant, BadgeStyle, Size } from './types';

export interface BadgeProps {
  /**
   * Visual style variant
   * - primary: Brand primary color
   * - secondary: Brand secondary color
   * - success: Success/green color
   * - warning: Warning/amber color
   * - danger: Danger/red color
   * - info: Info/cyan color
   * - neutral: Gray color
   */
  variant?: BadgeVariant;

  /**
   * Size variant
   * - sm: Small
   * - md: Medium
   * - lg: Large
   */
  size?: Size;

  /**
   * Badge style
   * - solid: Solid background
   * - outline: Transparent with border
   * - soft: Light background with colored text
   */
  style?: BadgeStyle;
  
  /**
   * Icon to display before children
   */
  icon?: React.ReactNode;
  
  /**
   * Make badge removable (shows X button)
   */
  onRemove?: () => void;
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  children: React.ReactNode;
}

/**
 * Badge Component
 * 
 * A versatile badge/tag component for labels, status indicators, and tags.
 * Uses design tokens for consistent styling.
 * 
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning" icon={<AlertIcon />}>Warning</Badge>
 * <Badge variant="primary" onRemove={() => console.log('removed')}>
 *   Removable
 * </Badge>
 * ```
 */
export function Badge({
  variant = 'neutral',
  size = 'md',
  style = 'solid',
  icon,
  onRemove,
  className = '',
  children,
}: BadgeProps) {
  // Base styles
  const baseStyles = 'inline-flex items-center font-semibold rounded-md transition-all duration-fast whitespace-nowrap';

  // Size styles (using design tokens where possible)
  const sizeStyles = {
    sm: 'text-xs px-2 py-1 gap-1',
    md: 'text-sm px-3 py-1 gap-1.5',
    lg: 'text-base px-4 py-2 gap-2',
  };
  
  // Variant styles by style type
  const variantStylesMap = {
    solid: {
      primary: 'bg-brand-primary text-white',
      secondary: 'bg-brand-secondary text-white',
      success: 'bg-success text-white',
      warning: 'bg-warning text-white',
      danger: 'bg-danger text-white',
      info: 'bg-info text-white',
      neutral: 'bg-gray-500 dark:bg-gray-600 text-white',
    },
    outline: {
      primary: 'bg-transparent border-2 border-brand-primary text-brand-primary',
      secondary: 'bg-transparent border-2 border-brand-secondary text-brand-secondary',
      success: 'bg-transparent border-2 border-success text-success',
      warning: 'bg-transparent border-2 border-warning text-warning',
      danger: 'bg-transparent border-2 border-danger text-danger',
      info: 'bg-transparent border-2 border-info text-info',
      neutral: 'bg-transparent border-2 border-gray-500 text-gray-500 dark:border-gray-400 dark:text-gray-400',
    },
    soft: {
      primary: 'bg-brand-primary-bg dark:bg-brand-primary-bg-dark/30 text-brand-primary',
      secondary: 'bg-brand-secondary-bg dark:bg-brand-secondary-bg-dark/30 text-brand-secondary',
      success: 'bg-success-bg dark:bg-success-bg text-success',
      warning: 'bg-warning-bg dark:bg-warning-bg text-warning',
      danger: 'bg-danger-bg dark:bg-danger-bg text-danger',
      info: 'bg-info-bg dark:bg-info-bg text-info',
      neutral: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    },
  };
  
  const variantStyles = variantStylesMap[style][variant];
  
  // Combine all styles
  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles} ${className}`.trim();
  
  return (
    <span className={combinedClassName}>
      {/* Icon */}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      
      {/* Badge text */}
      <span>{children}</span>
      
      {/* Remove button */}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="flex-shrink-0 ml-1 hover:opacity-70 transition-opacity focus:outline-none"
          aria-label="Remove"
        >
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

/**
 * Badge Group Component
 * 
 * Groups multiple badges together with consistent spacing.
 * 
 * @example
 * ```tsx
 * <BadgeGroup>
 *   <Badge variant="primary">React</Badge>
 *   <Badge variant="secondary">TypeScript</Badge>
 *   <Badge variant="success">Node.js</Badge>
 * </BadgeGroup>
 * ```
 */
export function BadgeGroup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Status Badge Component
 * 
 * Specialized badge for status indicators with a dot.
 * 
 * @example
 * ```tsx
 * <StatusBadge variant="success">Online</StatusBadge>
 * <StatusBadge variant="danger">Offline</StatusBadge>
 * ```
 */
export function StatusBadge({
  variant = 'neutral',
  size = 'md',
  className = '',
  children,
}: {
  variant?: BadgeProps['variant'];
  size?: BadgeProps['size'];
  className?: string;
  children: React.ReactNode;
}) {
  // Dot colors by variant
  const dotColors = {
    primary: 'bg-brand-primary',
    secondary: 'bg-brand-secondary',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    info: 'bg-info',
    neutral: 'bg-gray-500',
  };
  
  // Dot sizes
  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };
  
  return (
    <Badge variant={variant} size={size} style="soft" className={className}>
      <span className={`${dotSizes[size]} ${dotColors[variant]} rounded-full animate-pulse`} />
      {children}
    </Badge>
  );
}

/**
 * Count Badge Component
 * 
 * Specialized badge for displaying counts/numbers.
 * 
 * @example
 * ```tsx
 * <CountBadge count={5} />
 * <CountBadge count={99} max={99} />
 * ```
 */
export function CountBadge({
  count,
  max,
  variant = 'danger',
  className = '',
}: {
  count: number;
  max?: number;
  variant?: BadgeProps['variant'];
  className?: string;
}) {
  const displayCount = max && count > max ? `${max}+` : count.toString();
  
  return (
    <Badge
      variant={variant}
      size="sm"
      style="solid"
      className={`rounded-full min-w-[1.25rem] h-5 px-1.5 justify-center ${className}`.trim()}
    >
      {displayCount}
    </Badge>
  );
}

