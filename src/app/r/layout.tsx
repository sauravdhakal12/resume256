'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useUser } from '@stackframe/stack';
import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ResumeLoadingState } from '@/components/common/ResumeLoadingState';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const isPreviewMode = searchParams.get('preview') === 'true';
  
  // Only authenticate in preview mode - public share links skip Stack Auth entirely
  const user = isPreviewMode ? useUser({ or: 'return-null' }) : null;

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
  const searchParams = useSearchParams();
  const isPreviewMode = searchParams.get('preview') === 'true';

  // Only wrap in Suspense for preview mode (Stack Auth requirement)
  // Public share links bypass authentication for faster loading
  if (isPreviewMode) {
    return (
      <Suspense fallback={<ResumeLoadingState stage="auth" />}>
        <LayoutContent>{children}</LayoutContent>
      </Suspense>
    );
  }

  // Public share links: no authentication needed
  return <LayoutContent>{children}</LayoutContent>;
}

