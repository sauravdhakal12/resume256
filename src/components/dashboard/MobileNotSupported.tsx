'use client';

import { useEffect, useState } from 'react';
import DashboardLogo from './DashboardLogo';

interface MobileNotSupportedProps {
  children: React.ReactNode;
  /**
   * Custom title for the blocking screen (default: "Desktop Only")
   */
  title?: string;
  /**
   * Custom message for the blocking screen
   */
  message?: string;
}

/**
 * Component that detects mobile devices and shows a "not supported" message
 * Blocks access to the dashboard on mobile devices
 */
export default function MobileNotSupported({
  children,
  title = "Desktop Only",
  message = "Resume256 dashboard is designed for desktop use only. Please access this application from a desktop or laptop computer for the best experience."
}: MobileNotSupportedProps) {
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-brand-primary/5 to-brand-accent/5 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-brand-accent/20 dark:border-brand-accent-hover/30 p-8 text-center">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <DashboardLogo size="lg" showText={false} />
            </div>

            {/* Message */}
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {title}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {message}
            </p>

            {/* Info */}
            <div className="bg-brand-accent/5 dark:bg-brand-accent-hover/20 rounded-lg p-4 border border-brand-accent/20 dark:border-brand-accent-hover/30">
              <p className="text-sm text-brand-accent-hover dark:text-brand-accent/20">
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

