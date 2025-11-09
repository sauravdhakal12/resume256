'use client';

import { Suspense } from 'react';
import { useUser } from '@stackframe/stack';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';

function LayoutContent({ children }: { children: React.ReactNode }) {
  // Get authenticated user if available (for preview mode)
  // Returns null if not authenticated (for public share links)
  const user = useUser({ or: 'return-null' });

  return (
    <EncryptionProvider userId={user?.id ?? null}>
      {children}
    </EncryptionProvider>
  );
}

export default function PublicResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <LayoutContent>{children}</LayoutContent>
    </Suspense>
  );
}

