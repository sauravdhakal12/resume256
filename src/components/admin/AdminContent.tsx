'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';
import Loading from '@/components/common/Loading';

export default function AdminContent({ children }: { children: React.ReactNode }) {
  const { isLoading } = useEncryption();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loading size="lg" />
      </div>
    );
  }

  // Always show the dashboard - let individual pages handle encryption key setup
  return <>{children}</>;
}

