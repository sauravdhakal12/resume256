'use client';

import { useEffect, useState } from 'react';
import DashboardLogo from './DashboardLogo';

/**
 * Component that detects mobile devices and shows a "not supported" message
 * Blocks access to the dashboard on mobile devices
 */
export default function MobileNotSupported({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Check if device is mobile based on screen width
    // Using 1024px (lg breakpoint) as the cutoff
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Don't render anything on server to avoid hydration mismatch
  if (!isClient) {
    return null;
  }

  // Show mobile blocking screen
  if (isMobile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-purple-200/50 dark:border-purple-700/30 p-8 text-center">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <DashboardLogo size="lg" showText={true} />
            </div>

            {/* Icon */}
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center">
                <svg 
                  className="w-10 h-10 text-purple-600 dark:text-purple-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                  />
                </svg>
              </div>
            </div>

            {/* Message */}
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Desktop Only
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Resume256 dashboard is designed for desktop use only. Please access this application from a desktop or laptop computer for the best experience.
            </p>

            {/* Info */}
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200/50 dark:border-purple-700/30">
              <p className="text-sm text-purple-900 dark:text-purple-200">
                <strong>Minimum screen width:</strong> 1024px
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render children for desktop
  return <>{children}</>;
}

