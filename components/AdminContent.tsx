'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';
import EncryptionKeySetup from './EncryptionKeySetup';

export default function AdminContent({ children }: { children: React.ReactNode }) {
  const { hasKey, isLoading, refreshKeyStatus } = useEncryption();

  // Derive showSetup from hasKey and isLoading - no separate state needed
  const showSetup = !isLoading && !hasKey;

  const handleSetupComplete = async () => {
    await refreshKeyStatus();
  };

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

  if (showSetup) {
    return (
      <EncryptionKeySetup
        inline={true}
        onComplete={handleSetupComplete}
      />
    );
  }

  return <>{children}</>;
}

