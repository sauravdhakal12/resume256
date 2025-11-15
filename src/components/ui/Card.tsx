import React from 'react';
import type { CardVariant, CardPadding, GridColumns } from './types';

export interface CardProps {
  /**
   * Visual style variant
   * - default: Solid background with border
   * - glass: Glassmorphism with backdrop blur
   * - elevated: Solid with enhanced shadow
   * - outline: Transparent with border only
   */
  variant?: CardVariant;

  /**
   * Padding size
   * - none: No padding
   * - sm: Small padding
   * - md: Medium padding
   * - lg: Large padding
   */
  padding?: CardPadding;
  
  /**
   * Enable hover effect
   */
  hoverable?: boolean;
  
  /**
   * Make card clickable
   */
  onClick?: () => void;
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  children: React.ReactNode;
}

/**
 * Card Component
 * 
 * A versatile card component with multiple variants including glassmorphism.
 * Uses design tokens for consistent styling across the application.
 * 
 * @example
 * ```tsx
 * <Card variant="glass" padding="md">
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </Card>
 * 
 * <Card variant="elevated" hoverable onClick={() => console.log('clicked')}>
 *   Clickable card
 * </Card>
 * ```
 */
export function Card({
  variant = 'default',
  padding = 'md',
  hoverable = false,
  onClick,
  className = '',
  children,
}: CardProps) {
  // Base styles
  const baseStyles = 'rounded-xl transition-all duration-normal';
  
  // Variant styles
  const variantStyles = {
    default: 'bg-surface dark:bg-gray-800 border border-border dark:border-gray-700 shadow-lg',
    glass: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-border/50 dark:border-gray-700/50 shadow-xl',
    elevated: 'bg-surface dark:bg-gray-800 border border-border dark:border-gray-700 shadow-xl',
    outline: 'bg-transparent border-2 border-border dark:border-gray-700',
  };
  
  // Padding styles (using design tokens)
  const paddingStyles = {
    none: '',
    sm: 'p-element',
    md: 'p-component',
    lg: 'p-8',
  };

  // Hover styles (using standard scale instead of arbitrary value)
  const hoverStyles = hoverable
    ? 'hover:shadow-2xl hover:scale-105 hover:-translate-y-1'
    : '';
  
  // Clickable styles
  const clickableStyles = onClick
    ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2'
    : '';
  
  // Combine all styles
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${paddingStyles[padding]} ${hoverStyles} ${clickableStyles} ${className}`.trim();
  
  // Use button for clickable cards for accessibility
  if (onClick) {
    return (
      <button
        type="button"
        className={combinedClassName}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
  
  return (
    <div className={combinedClassName}>
      {children}
    </div>
  );
}

/**
 * Card Header Component
 * 
 * Standardized header section for cards.
 * 
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <h3>Card Title</h3>
 *   </CardHeader>
 *   <CardBody>Content</CardBody>
 * </Card>
 * ```
 */
export function CardHeader({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-b border-border dark:border-gray-700 pb-4 mb-4 ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Card Body Component
 * 
 * Main content area for cards.
 */
export function CardBody({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

/**
 * Card Footer Component
 * 
 * Footer section for cards, typically for actions.
 * 
 * @example
 * ```tsx
 * <Card>
 *   <CardBody>Content</CardBody>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 * ```
 */
export function CardFooter({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-t border-border dark:border-gray-700 pt-4 mt-4 flex gap-inline ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Card Grid Component
 * 
 * Responsive grid layout for multiple cards.
 * 
 * @example
 * ```tsx
 * <CardGrid>
 *   <Card>Card 1</Card>
 *   <Card>Card 2</Card>
 *   <Card>Card 3</Card>
 * </CardGrid>
 * ```
 */
export function CardGrid({
  children,
  columns = 3,
  className = '',
}: {
  children: React.ReactNode;
  columns?: GridColumns;
  className?: string;
}) {
  const columnStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };
  
  return (
    <div className={`grid ${columnStyles[columns]} gap-component ${className}`.trim()}>
      {children}
    </div>
  );
}

