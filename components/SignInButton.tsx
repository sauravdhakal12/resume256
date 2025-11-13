'use client';

import Link from 'next/link';

interface SignInButtonProps {
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  disabledMessage?: string;
}

export default function SignInButton({
  variant = 'primary',
  size = 'lg',
  className = '',
  children,
  disabled = false,
  disabledMessage
}: SignInButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300';
  const enabledStyles = 'shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105';
  const disabledStyles = 'opacity-60 cursor-not-allowed';

  const variantStyles = {
    primary: disabled
      ? 'text-white bg-gradient-to-r from-blue-500 to-sky-500'
      : 'text-white bg-gradient-to-r from-blue-500 to-sky-500 hover:from-blue-600 hover:to-sky-600',
    secondary: disabled
      ? 'text-gray-700 bg-white border-2 border-gray-200'
      : 'text-gray-700 bg-white hover:bg-gray-50 border-2 border-gray-200',
    white: disabled
      ? 'text-blue-600 bg-white'
      : 'text-blue-600 bg-white hover:bg-gray-50'
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const content = children || (
    <>
      <svg
        className="w-5 h-5 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
      Create Your Resume
      <svg className={`w-5 h-5 ml-2 ${!disabled && 'group-hover:translate-x-1'} transition-transform`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </>
  );

  if (disabled) {
    const button = (
      <button
        disabled
        className={`group w-full sm:w-auto ${baseStyles} ${disabledStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      >
        {content}
      </button>
    );

    // If there's a disabled message, wrap in tooltip
    if (disabledMessage) {
      return (
        <div className="relative inline-block w-full sm:w-auto group/tooltip">
          {button}
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg shadow-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-200 whitespace-nowrap pointer-events-none z-50">
            {disabledMessage}
            {/* Tooltip arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
              <div className="border-8 border-transparent border-t-slate-800"></div>
            </div>
          </div>
        </div>
      );
    }

    return button;
  }

  return (
    <Link
      href="/handler/signin"
      className={`group w-full sm:w-auto ${baseStyles} ${enabledStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {content}
    </Link>
  );
}

