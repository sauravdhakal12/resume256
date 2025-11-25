'use client';

import { usePathname } from 'next/navigation';
import DashboardSidebar from './DashboardSidebar';
import EncryptionLoadingWrapper from '@/components/providers/EncryptionLoadingWrapper';
import { useEncryption } from '@/lib/crypto/encryption-context';

interface DashboardLayoutContentProps {
  children: React.ReactNode;
  user: {
    displayName: string | null;
    primaryEmail: string | null;
  };
}

/**
 * Client-side layout component that handles conditional sidebar rendering
 * Hides dashboard sidebar on edit pages for full-screen experience
 */
export default function DashboardLayoutContent({
  children,
  user
}: DashboardLayoutContentProps) {
  const pathname = usePathname();
  const { hasKey } = useEncryption();

  // Hide dashboard sidebar on edit and new resume pages for full-screen experience
  const isFullScreenPage =
    (pathname?.includes('/resumes/') && pathname?.includes('/edit')) ||
    pathname?.includes('/resumes/new');

  return (
    <div className="relative h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex overflow-hidden">
      {/* Premium animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400/10 dark:bg-pink-500/5 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Sidebar - Hidden on full-screen pages */}
      {!isFullScreenPage && (
        <DashboardSidebar user={user} hasKey={hasKey} />
      )}

      {/* Main Content */}
      <main className={`relative flex-1 ${isFullScreenPage ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        {isFullScreenPage ? (
          // Full-screen pages: no padding, let page handle its own layout
          children
        ) : (
          // Normal pages: contained with padding
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <EncryptionLoadingWrapper>
              {children}
            </EncryptionLoadingWrapper>
          </div>
        )}
      </main>
    </div>
  );
}
