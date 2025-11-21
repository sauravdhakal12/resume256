'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useUser } from '@stackframe/stack';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ResumeLoadingState } from '@/components/common/ResumeLoadingState';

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
  // Always wrap in Suspense because useSearchParams() and useUser() require it
  return (
    <Suspense fallback={<ResumeLoadingState stage="auth" />}>
      <LayoutContent>{children}</LayoutContent>
    </Suspense>
  );
}

