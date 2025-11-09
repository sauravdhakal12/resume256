'use client';

import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from './ToastContainer';

interface AdminLayoutClientProps {
  children: React.ReactNode;
  userId?: string;
}

export default function AdminLayoutClient({ children, userId }: AdminLayoutClientProps) {
  return (
    <EncryptionProvider userId={userId}>
      <ToastProvider>
        {children}
      </ToastProvider>
    </EncryptionProvider>
  );
}

