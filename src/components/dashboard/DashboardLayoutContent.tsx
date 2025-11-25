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
