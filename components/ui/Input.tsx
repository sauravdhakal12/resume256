import React, { useId } from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Input label
   */
  label?: string;
  
  /**
   * Helper text below input
   */
  helperText?: string;
  
  /**
   * Error message (shows error state)
   */
  error?: string;
  
  /**
   * Size variant
   * - sm: Small (py-2)
   * - md: Medium (py-2.5)
   * - lg: Large (py-3)
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Full width input
   */
  fullWidth?: boolean;
  
  /**
   * Icon to display before input
   */
  icon?: React.ReactNode;
  
  /**
   * Icon to display after input
   */
  iconAfter?: React.ReactNode;
}

/**
 * Input Component
 * 
 * A consistent form input component using design tokens.
 * Supports labels, helper text, error states, and icons.
 * 
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="you@example.com"
 *   helperText="We'll never share your email"
 * />
 * 
 * <Input
 *   label="Password"
 *   type="password"
 *   error="Password is required"
 * />
 * ```
 */
export function Input({
  label,
  helperText,
  error,
  size = 'md',
  fullWidth = false,
  icon,
  iconAfter,
  className = '',
  id,
  ...props
}: InputProps) {
  // Generate ID if not provided (using React's useId for SSR safety)
  const generatedId = useId();
  const inputId = id || generatedId;

  // Base styles
  const baseStyles = 'border-2 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-normal font-medium';
  
  // Size styles
  const sizeStyles = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-5 py-3 text-lg',
  };
  
  // State styles
  const stateStyles = error
    ? 'border-danger focus:ring-danger'
    : 'border-border dark:border-gray-600 focus:ring-brand-accent';
  
  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';
  
  // Icon padding adjustments
  const iconPaddingStyles = icon ? 'pl-10' : '';
  const iconAfterPaddingStyles = iconAfter ? 'pr-10' : '';
  
  // Combine input styles
  const inputClassName = `${baseStyles} ${sizeStyles[size]} ${stateStyles} ${widthStyles} ${iconPaddingStyles} ${iconAfterPaddingStyles} ${className}`.trim();
  
  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-foreground mb-2"
        >
          {label}
        </label>
      )}
      
      {/* Input wrapper for icons */}
      <div className="relative">
        {/* Icon before */}
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
            {icon}
          </div>
        )}
        
        {/* Input */}
        <input
          id={inputId}
          className={inputClassName}
          {...props}
        />
        
        {/* Icon after */}
        {iconAfter && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
            {iconAfter}
          </div>
        )}
      </div>
      
      {/* Helper text or error */}
      {(helperText || error) && (
        <p className={`mt-2 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * Textarea label
   */
  label?: string;
  
  /**
   * Helper text below textarea
   */
  helperText?: string;
  
  /**
   * Error message (shows error state)
   */
  error?: string;
  
  /**
   * Full width textarea
   */
  fullWidth?: boolean;
}

/**
 * Textarea Component
 * 
 * A consistent textarea component using design tokens.
 * 
 * @example
 * ```tsx
 * <Textarea
 *   label="Description"
 *   placeholder="Enter description..."
 *   rows={4}
 * />
 * ```
 */
export function Textarea({
  label,
  helperText,
  error,
  fullWidth = false,
  className = '',
  id,
  ...props
}: TextareaProps) {
  // Generate ID if not provided (using React's useId for SSR safety)
  const generatedId = useId();
  const textareaId = id || generatedId;

  // Base styles
  const baseStyles = 'border-2 rounded-xl px-4 py-2.5 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-normal font-medium resize-vertical';
  
  // State styles
  const stateStyles = error
    ? 'border-danger focus:ring-danger'
    : 'border-border dark:border-gray-600 focus:ring-brand-accent';
  
  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';
  
  // Combine styles
  const textareaClassName = `${baseStyles} ${stateStyles} ${widthStyles} ${className}`.trim();
  
  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {/* Label */}
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-semibold text-foreground mb-2"
        >
          {label}
        </label>
      )}
      
      {/* Textarea */}
      <textarea
        id={textareaId}
        className={textareaClassName}
        {...props}
      />
      
      {/* Helper text or error */}
      {(helperText || error) && (
        <p className={`mt-2 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /**
   * Select label
   */
  label?: string;
  
  /**
   * Helper text below select
   */
  helperText?: string;
  
  /**
   * Error message (shows error state)
   */
  error?: string;
  
  /**
   * Full width select
   */
  fullWidth?: boolean;
  
  /**
   * Options for the select
   */
  options?: Array<{ value: string; label: string }>;
}

/**
 * Select Component
 * 
 * A consistent select dropdown component using design tokens.
 * 
 * @example
 * ```tsx
 * <Select
 *   label="Country"
 *   options={[
 *     { value: 'us', label: 'United States' },
 *     { value: 'uk', label: 'United Kingdom' },
 *   ]}
 * />
 * ```
 */
export function Select({
  label,
  helperText,
  error,
  fullWidth = false,
  options,
  className = '',
  id,
  children,
  ...props
}: SelectProps) {
  // Generate ID if not provided (using React's useId for SSR safety)
  const generatedId = useId();
  const selectId = id || generatedId;

  // Base styles
  const baseStyles = 'border-2 rounded-xl px-4 py-2.5 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-normal font-medium appearance-none cursor-pointer';
  
  // State styles
  const stateStyles = error
    ? 'border-danger focus:ring-danger'
    : 'border-border dark:border-gray-600 focus:ring-brand-accent';
  
  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';
  
  // Combine styles
  const selectClassName = `${baseStyles} ${stateStyles} ${widthStyles} ${className}`.trim();
  
  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {/* Label */}
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-foreground mb-2"
        >
          {label}
        </label>
      )}
      
      {/* Select wrapper for custom arrow */}
      <div className="relative">
        <select
          id={selectId}
          className={selectClassName}
          {...props}
        >
          {options
            ? options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))
            : children}
        </select>
        
        {/* Custom dropdown arrow */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {/* Helper text or error */}
      {(helperText || error) && (
        <p className={`mt-2 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}

