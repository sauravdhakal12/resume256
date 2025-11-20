'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';
import Loading from '@/components/common/Loading';

/**
 * Wrapper component that shows a loading state while encryption context is initializing.
 * Used in the dashboard to ensure encryption is ready before rendering content.
 */
export default function EncryptionLoadingWrapper({ children }: { children: React.ReactNode }) {
  const { isLoading } = useEncryption();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loading size="lg" />
      </div>
    );
  }

  // Always show the dashboard - let individual pages handle encryption key setup
  return <>{children}</>;
}

