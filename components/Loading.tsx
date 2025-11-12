'use client';

interface LoadingProps {
  /**
   * Size of the loading spinner
   * xs: 16px (for inline/button use)
   * sm: 24px
   * md: 32px (default)
   * lg: 48px
   * xl: 64px (for full page)
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  /**
   * Whether to center the spinner in a full-screen container
   */
  fullScreen?: boolean;
  
  /**
   * Whether to center the spinner in its container
   */
  center?: boolean;
  
  /**
   * Custom color for the spinner (defaults to blue-600)
   */
  color?: string;
}

/**
 * Reusable loading spinner component
 * Provides consistent loading states across the application
 */
export default function Loading({
  size = 'md',
  className = '',
  fullScreen = false,
  center = false,
  color = 'text-blue-600',
}: LoadingProps) {
  // Size mappings
  const sizeClasses = {
    xs: 'h-4 w-4',
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  const spinner = (
    <svg
      className={`animate-spin ${sizeClasses[size]} ${color} ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Loading"
      role="status"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        {spinner}
      </div>
    );
  }

  if (center) {
    return (
      <div className="flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
}

