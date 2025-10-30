'use client';

import { useEffect, useState } from 'react';
import { EncryptionProvider, useEncryption } from '@/lib/crypto/encryption-context';
import { ToastProvider } from './ToastContainer';
import EncryptionKeySetup from './EncryptionKeySetup';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { hasKey, isLoading, refreshKeyStatus } = useEncryption();
  const [showSetup, setShowSetup] = useState(false);

  useEffect(() => {
    if (!isLoading && !hasKey) {
      setShowSetup(true);
    }
  }, [isLoading, hasKey]);

  const handleSetupComplete = async () => {
    await refreshKeyStatus();
    setShowSetup(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading encryption settings...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {showSetup && (
        <EncryptionKeySetup
          onComplete={handleSetupComplete}
        />
      )}
      {children}
    </>
  );
}

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <EncryptionProvider>
      <ToastProvider>
        <AdminLayoutContent>{children}</AdminLayoutContent>
      </ToastProvider>
    </EncryptionProvider>
  );
}

