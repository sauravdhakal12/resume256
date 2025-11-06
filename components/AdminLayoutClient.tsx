'use client';

import { SessionProvider } from 'next-auth/react';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from './ToastContainer';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <EncryptionProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </EncryptionProvider>
    </SessionProvider>
  );
}

