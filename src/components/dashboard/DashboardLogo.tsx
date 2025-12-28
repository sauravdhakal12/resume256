'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface DashboardLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

/**
 * Impressive animated logo for Resume256 dashboard
 * Features: Shield icon with lock, 3D depth, encryption theme, hover effects
 */
export default function DashboardLogo({
  size = 'md',
  showText = true,
  className = ''
}: DashboardLogoProps) {
  // Randomize the shine delay per instance to avoid perfect sync in grids
  // Set on client only to avoid hydration mismatch
  const [shineDelay, setShineDelay] = useState<string>('0.15s');

  useEffect(() => {
    setShineDelay(`${(Math.random() * 0.6 + 0.05).toFixed(2)}s`);
  }, []);

  // Size configurations
  const sizeConfig = {
    sm: {
      container: 'w-10 h-10',
      icon: 'w-5 h-5',
      text: 'text-base',
    },
    md: {
      container: 'w-14 h-14',
      icon: 'w-7 h-7',
      text: 'text-xl',
    },
    lg: {
      container: 'w-20 h-20',
      icon: 'w-10 h-10',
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
      {/* Logo Icon Container - Simple and Clean */}
      <div className="relative overflow-visible">
        {/* Animated glow effect */}
        <div className={`
          absolute inset-0 ${config.container} rounded-2xl
          bg-gradient-to-br from-brand-primary via-brand-primary to-brand-accent-hover
          opacity-0 group-hover:opacity-70 blur-xl
          transition-all duration-500 ease-out
        `} />

        {/* Main icon container */}
        <div className={`
          relative ${config.container}
          bg-gradient-to-br from-brand-primary-hover via-brand-primary-hover to-brand-accent-hover
          dark:from-brand-primary dark:via-brand-primary dark:to-brand-accent-hover
          rounded-2xl
          flex items-center justify-center
          shadow-xl shadow-brand-primary/30 dark:shadow-brand-primary/20
          transition-all duration-500 ease-out
          group-hover:scale-105
          group-hover:shadow-2xl group-hover:shadow-brand-primary/50
          border border-white/20 dark:border-white/10
          drop-shadow-lg
        `}>
          {/* Shield Icon - Clean and Simple with Bronze Shimmer */}
          <svg
            className="w-full h-full p-1"
            viewBox="-2 -2 28 28"
            preserveAspectRatio="xMidYMid meet"
            style={{ "--shine-delay": shineDelay } as React.CSSProperties}
          >
            <defs>
              {/* Drop shadow filter (expanded region to prevent clipping) */}
              <filter id="dropShadow" x="-30%" y="-30%" width="160%" height="200%" colorInterpolationFilters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" />
                <feOffset dx="0" dy="2" result="offsetblur" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.4" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Shiny sweep gradient + mask for shield */}
              <linearGradient id="shieldShineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#000" stopOpacity="0" />
                <stop offset="42%" stopColor="#e6ffd1" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff4b3" stopOpacity="0.85" />
                <stop offset="58%" stopColor="#d0e3ff" stopOpacity="0.30" />

                <stop offset="70%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </linearGradient>

              <mask id="shieldMask">
                <rect x="-100" y="-100" width="300" height="300" fill="black" />
                <path d="M12 2L4 5v6c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3z" fill="white" />
              </mask>

              {/* Pulsing gradient for animated glow - radiates across entire shield */}
              <radialGradient id="pulseGradient" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#d1d5db" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#9ca3af" stopOpacity="0.1" />
              </radialGradient>

            </defs>

            {/* Shield background with drop shadow */}
            <path
              d="M12 2L4 5v6c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3z"
              fill="white"
              opacity="0.95"
              filter="url(#dropShadow)"
              className="transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Animated pulsing gradient glow - fills entire shield */}
            <g mask="url(#shieldMask)" className="pointer-events-none">
              <circle
                cx="12"
                cy="10"
                r="12"
                fill="url(#pulseGradient)"
                className="shield-pulse-glow"
              />
            </g>

            {/* Lock icon on top of glow */}
            <g transform="translate(12, 12) scale(0.74) translate(-8, -10.5)" filter="url(#dropShadow)">
              <rect x="2" y="7" width="12" height="9" rx="1" fill="var(--color-brand-primary)" />
              <path d="M5 7V5c0-1.7 1.3-3 3-3s3 1.3 3 3v2" stroke="var(--color-brand-primary)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx="8" cy="11.5" r="1.2" fill="white" />
            </g>

            {/* On-load shiny sweep clipped to the shield */}
            <g mask="url(#shieldMask)" className="pointer-events-none">
              <rect
                className="shield-shine"
                x="-28"
                y="-8"
                width="56"
                height="40"
                fill="url(#shieldShineGradient)"
              />

            </g>
            <path
              d="M12 2L4 5v6c0 5 3.4 9.7 8 10.9 4.6-1.2 8-5.9 8-10.9V5l-8-3z"
              fill="none"
              stroke="rgba(0,0,0,0.38)"
              strokeWidth="1.6"
              pathLength="120"
              strokeDasharray="22 120"
              strokeDashoffset="120"
              className="rim-shine"
            />





          </svg>
        </div>
      </div>

      {/* Text Logo */}
      {showText && (
        <h1 className={`
          ${config.text} font-bold leading-none whitespace-nowrap
          bg-gradient-to-r from-brand-primary-hover via-brand-primary-hover to-brand-accent-hover
          dark:from-brand-primary-light dark:via-brand-primary-light dark:to-brand-accent-light
          bg-clip-text text-transparent
          transition-all duration-300
          group-hover:from-brand-primary group-hover:via-brand-primary group-hover:to-brand-accent
          dark:group-hover:from-brand-primary/30 dark:group-hover:via-brand-primary-light dark:group-hover:to-brand-accent-light
        `}>
          Resume<span className="font-bold">256</span>
        </h1>
      )}

      {/* Custom animations */}
      <style jsx>{`
        /* One-time shiny sweep across the shield on mount */
        @keyframes shield-shine-sweep {
          0%   { transform: translateX(-120%) rotate(-20deg); opacity: 0; }
          20%  { opacity: 0.35; }
          60%  { opacity: 0.18; }
          100% { transform: translateX(120%) rotate(-20deg); opacity: 0; }
        }
        .shield-shine {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          animation: shield-shine-sweep 3s ease-out var(--shine-delay, 0.15s) 1 both;
          pointer-events: none;
          mix-blend-mode: screen;

        }
        @media (prefers-reduced-motion: reduce) {
          .shield-shine { animation: none; opacity: 0; }
          .rim-shine { animation: none; opacity: 0; }

        }
        @keyframes rim-shine {
          0% { stroke-dashoffset: 120; opacity: 0; }
          15% { opacity: 0.4; }
          40% { opacity: 0.9; }
          65% { opacity: 0.6; }
          100% { stroke-dashoffset: -120; opacity: 0; }
        }
        .rim-shine {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          stroke-linecap: round;
          animation: rim-shine 2.4s cubic-bezier(.22,.61,.36,1) calc(var(--shine-delay, 0.15s) + .40s) 1 both;
        }
        /* Repeat shimmer on hover to make it more noticeable */
        .group:hover .rim-shine {
          animation-iteration-count: infinite;
          animation-duration: 1.8s;
        }

        /* Pulsing glow animation - radiates across entire shield */
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        .shield-pulse-glow {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }


      `}</style>
    </Link>
  );
}

