'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useUser } from '@stackframe/stack';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const isPreviewMode = searchParams.get('preview') === 'true';

  // Always call the hook unconditionally (React rules requirement)
  // Only use the result in preview mode - public share links skip Stack Auth entirely
  const user = useUser({ or: 'return-null' });
  const effectiveUserId = isPreviewMode ? (user?.id ?? null) : null;

  return (
    <EncryptionProvider userId={effectiveUserId}>
      {children}
    </EncryptionProvider>
  );
}

export default function PublicResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Suspense required for useSearchParams() and useUser()
  // Using minimal fallback to prevent flashing - page component handles loading states
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LayoutContent>{children}</LayoutContent>
    </Suspense>
  );
}

