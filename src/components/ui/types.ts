/**
 * Shared TypeScript types for UI components
 * 
 * This file contains common type definitions used across multiple UI components
 * to ensure consistency and reduce duplication.
 */

/**
 * Standard size variants used across components
 */
export type Size = 'sm' | 'md' | 'lg';

/**
 * Button component variants
 */
export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'neutral';

/**
 * Badge component variants
 */
export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

/**
 * Badge style types
 */
export type BadgeStyle = 'solid' | 'outline' | 'soft';

/**
 * Card component variants
 */
export type CardVariant = 'default' | 'glass' | 'elevated' | 'outline';

/**
 * Card padding sizes
 */
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * Grid column counts for responsive layouts
 */
export type GridColumns = 1 | 2 | 3 | 4;

