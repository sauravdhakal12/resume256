'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';

export default function AdminContent({ children }: { children: React.ReactNode }) {
  const { isLoading } = useEncryption();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading encryption settings...</p>
        </div>
      </div>
    );
  }

  // Always show the dashboard - let individual pages handle encryption key setup
  return <>{children}</>;
}

