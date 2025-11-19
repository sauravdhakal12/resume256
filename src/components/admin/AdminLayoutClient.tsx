'use client';

import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from '@/components/common/ToastContainer';
import { DashboardStateProvider } from '@/lib/contexts/dashboard-state-context';

interface AdminLayoutClientProps {
  children: React.ReactNode;
  userId?: string;
}

export default function AdminLayoutClient({ children, userId }: AdminLayoutClientProps) {
  return (
    <EncryptionProvider userId={userId}>
      <ToastProvider>
        <DashboardStateProvider>
          {children}
        </DashboardStateProvider>
      </ToastProvider>
    </EncryptionProvider>
  );
}

