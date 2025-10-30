'use client';

import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from './ToastContainer';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <EncryptionProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </EncryptionProvider>
  );
}

