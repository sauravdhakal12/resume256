import React from 'react';
import Link from 'next/link';
import type { ButtonVariant, Size } from './types';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /**
   * Visual style variant
   * - primary: Main brand gradient (blue to sky)
   * - secondary: Success gradient (emerald to teal)
   * - accent: Accent gradient (purple to pink)
   * - outline: White background with border
   * - ghost: Transparent background
   * - danger: Red/destructive actions
   * - neutral: Gray/neutral actions
   */
  variant?: ButtonVariant;

  /**
   * Size variant
   * - sm: Small
   * - md: Medium
   * - lg: Large
   */
  size?: Size;

  /**
   * Full width button
   */
  fullWidth?: boolean;

  /**
   * Loading state
   */
  loading?: boolean;

  /**
   * Icon to display before children
   */
  icon?: React.ReactNode;

  /**
   * Icon to display after children
   */
  iconAfter?: React.ReactNode;

  /**
   * If provided, renders as a Link instead of button
   */
  href?: string;

  /**
   * Disabled state
   */
  disabled?: boolean;

  children?: React.ReactNode;
}

/**
 * Button Component
 * 
 * A unified button component using design tokens for consistent styling.
 * Replaces inline button implementations and provides a standard API.
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="md">Click me</Button>
 * <Button variant="secondary" icon={<PlusIcon />}>Add Item</Button>
 * <Button variant="outline" loading>Loading...</Button>
 * ```
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
  iconAfter,
  href,
  className = '',
  children,
  ...props
}: ButtonProps) {
  // Base styles - always applied
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-normal ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  // Variant styles
  const variantStyles = {
    primary: disabled || loading
      ? 'bg-gradient-primary text-text-on-color opacity-60 cursor-not-allowed'
      : 'bg-gradient-primary hover:bg-gradient-primary-hover text-text-on-color shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-brand-primary',

    secondary: disabled || loading
      ? 'bg-gradient-secondary text-text-on-color opacity-60 cursor-not-allowed'
      : 'bg-gradient-secondary hover:bg-gradient-secondary-hover text-text-on-color shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-success',

    accent: disabled || loading
      ? 'bg-gradient-accent text-text-on-color opacity-60 cursor-not-allowed'
      : 'bg-gradient-accent hover:bg-gradient-accent-hover text-text-on-color shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-brand-accent',

    outline: disabled || loading
      ? 'bg-background border-2 border-border text-foreground opacity-60 cursor-not-allowed'
      : 'bg-background hover:bg-surface border-2 border-border hover:border-brand-primary-light text-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-brand-primary',

    ghost: disabled || loading
      ? 'bg-transparent text-muted cursor-not-allowed'
      : 'bg-transparent hover:bg-surface text-foreground hover:text-brand-primary focus:ring-brand-primary',

    danger: disabled || loading
      ? 'bg-danger text-text-on-color opacity-60 cursor-not-allowed'
      : 'bg-danger hover:bg-danger-hover text-text-on-color shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-danger',

    neutral: disabled || loading
      ? 'bg-muted text-text-on-color opacity-60 cursor-not-allowed'
      : 'bg-muted hover:bg-muted-light text-text-on-color shadow-lg hover:shadow-xl hover:scale-[1.02] focus:ring-muted',
  };

  // Size styles - increased padding for better height
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3',
  };

  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';

  // Combine all styles
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} ${className}`.trim();

  // Content to render
  const content = (
    <>
      {/* Loading spinner */}
      {loading && (
        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}

      {/* Icon before */}
      {!loading && icon && icon}

      {/* Children */}
      {children}

      {/* Icon after */}
      {!loading && iconAfter && iconAfter}
    </>
  );

  // Render as Link if href is provided
  if (href && !disabled && !loading) {
    return (
      <Link
        href={href}
        className={combinedClassName}
      >
        {content}
      </Link>
    );
  }

  // Render as button
  return (
    <button
      className={combinedClassName}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
}

/**
 * Button Group Component
 * 
 * Groups multiple buttons together with consistent spacing.
 * 
 * @example
 * ```tsx
 * <ButtonGroup>
 *   <Button variant="primary">Save</Button>
 *   <Button variant="outline">Cancel</Button>
 * </ButtonGroup>
 * ```
 */
export function ButtonGroup({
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

