'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';
import Loading from '@/components/ui/feedback/Loading';

/**
 * Wrapper component that shows a loading state while encryption context is initializing.
 * Used in the dashboard to ensure encryption is ready before rendering content.
 */
export default function EncryptionLoadingWrapper({ children }: { children: React.ReactNode }) {
  const { isLoading } = useEncryption();

  if (isLoading) {
    return (
      <div className="fixed top-0 right-0 bottom-0 left-64 z-50 flex items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  // Always show the dashboard - let individual pages handle encryption key setup
  return <>{children}</>;
}

