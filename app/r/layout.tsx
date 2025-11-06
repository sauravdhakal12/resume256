'use client';

import { SessionProvider } from 'next-auth/react';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';

export default function PublicResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <EncryptionProvider>{children}</EncryptionProvider>
    </SessionProvider>
  );
}

