'use client';

import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from '@/components/common/ToastContainer';
import { DashboardStateProvider } from '@/lib/contexts/dashboard-state-context';

interface DashboardProvidersProps {
  children: React.ReactNode;
  userId?: string;
}

/**
 * Dashboard Providers Wrapper
 * 
 * Wraps the dashboard with all necessary context providers:
 * - EncryptionProvider: Manages encryption keys and state
 * - ToastProvider: Provides toast notification system
 * - DashboardStateProvider: Manages dashboard-specific state
 */
export default function DashboardProviders({ children, userId }: DashboardProvidersProps) {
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

