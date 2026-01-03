'use client';

import Link from 'next/link';

interface DashboardLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

/**
 * Dashboard logo for Resume256
 * Features: Shield icon with lock, clean design with subtle hover effect
 */
export default function DashboardLogo({
  size = 'md',
  showText = true,
  className = ''
}: DashboardLogoProps) {
  // Size configurations
  const sizeConfig = {
    sm: {
      container: 'w-10 h-10',
      text: 'text-base',
    },
    md: {
      container: 'w-14 h-14',
      text: 'text-xl',
    },
    lg: {
      container: 'w-20 h-20',
      text: 'text-2xl',
    },
  };

  const config = sizeConfig[size];

  return (
    <Link
      href="/dashboard"
      className={`flex items-center gap-1 group ${className}`}
      aria-label="Resume256 Dashboard Home"
    >
      {/* Logo Icon Container */}
      <div className="relative">
        {/* Hover glow effect */}
        <div className={`
          absolute inset-0 ${config.container} rounded-2xl
          bg-gradient-to-br from-brand-primary to-brand-accent-hover
          opacity-0 group-hover:opacity-50 blur-lg
          transition-opacity duration-300
        `} />

        {/* Main icon container */}
        <div className={`
          relative ${config.container}
          bg-gradient-to-br from-brand-primary-hover to-brand-accent-hover
          dark:from-brand-primary dark:to-brand-accent-hover
          rounded-2xl
          flex items-center justify-center
          shadow-lg shadow-brand-primary/20
          transition-all duration-300
          group-hover:scale-105
          group-hover:shadow-xl
          border border-white/20 dark:border-white/10
        `}>
          {/* Shield with Lock Icon */}
          <svg
            className="w-full h-full p-1.5"
            viewBox="0 0 24 24"
            fill="none"
          >
            {/* Shield background */}
            <path
              d="M12 2L4 5v6c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3z"
              fill="white"
              opacity="0.95"
            />

            {/* Lock icon */}
            <g transform="translate(12, 12) scale(0.74) translate(-8, -10.5)">
              <rect x="2" y="7" width="12" height="9" rx="1" fill="var(--color-brand-primary)" />
              <path d="M5 7V5c0-1.7 1.3-3 3-3s3 1.3 3 3v2" stroke="var(--color-brand-primary)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx="8" cy="11.5" r="1.2" fill="white" />
            </g>
          </svg>
        </div>
      </div>

      {/* Text Logo */}
      {showText && (
        <h1 className={`
          ${config.text} font-bold leading-none whitespace-nowrap
          bg-gradient-to-r from-brand-primary-hover to-brand-accent-hover
          dark:from-brand-primary-light dark:to-brand-accent-light
          bg-clip-text text-transparent
          transition-opacity duration-200
          group-hover:opacity-80
        `}>
          Resume<span className="font-bold">256</span>
        </h1>
      )}
    </Link>
  );
}
