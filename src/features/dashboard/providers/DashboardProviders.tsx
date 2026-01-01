'use client';

import { EncryptionProvider } from '@/lib/crypto/encryption-context';
import { ToastProvider } from '@/components/ui/notifications/ToastContainer';
import { DashboardStateProvider } from '@/features/dashboard/context/dashboard-state-context';
import { MobileNotSupported } from '@/features/dashboard/components';

interface DashboardProvidersProps {
  children: React.ReactNode;
  userId?: string;
}

/**
 * Dashboard Providers Wrapper
 *
 * Wraps the dashboard with all necessary context providers:
 * - MobileNotSupported: Blocks mobile access to dashboard
 * - EncryptionProvider: Manages encryption keys and state
 * - ToastProvider: Provides toast notification system
 * - DashboardStateProvider: Manages dashboard-specific state
 */
export default function DashboardProviders({ children, userId }: DashboardProvidersProps) {
  return (
    <MobileNotSupported>
      <EncryptionProvider userId={userId}>
        <ToastProvider>
          <DashboardStateProvider>
            {children}
          </DashboardStateProvider>
        </ToastProvider>
      </EncryptionProvider>
    </MobileNotSupported>
  );
}

