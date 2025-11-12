import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { exportAllKeys, deleteAllKeysSecurely } from '@/lib/crypto/secure-key-storage';
import { copyToClipboard } from '@/lib/utils/clipboard';

interface UseSecurityActionsOptions {
  encryptionKey: CryptoKey | null;
  userPassword: string | null;
  userId: string | null;
  refreshKeyStatus: () => Promise<void>;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

interface UseSecurityActionsReturn {
  exportedKey: string;
  setExportedKey: (key: string) => void;
  showKey: boolean;
  setShowKey: (show: boolean) => void;
  copied: boolean;
  showDeleteConfirm: boolean;
  setShowDeleteConfirm: (show: boolean) => void;
  deleteConfirmText: string;
  setDeleteConfirmText: (text: string) => void;
  showDeleteAccountConfirm: boolean;
  setShowDeleteAccountConfirm: (show: boolean) => void;
  deleteAccountConfirmText: string;
  setDeleteAccountConfirmText: (text: string) => void;
  isDeleting: boolean;
  handleExportKey: () => Promise<void>;
  handleCopyKey: () => void;
  handleDeleteKey: () => Promise<void>;
  handleDeleteAccount: () => Promise<void>;
}

/**
 * Hook for managing security settings actions
 * Handles key export, key deletion, and account deletion
 */
export function useSecurityActions({
  encryptionKey,
  userPassword,
  userId,
  refreshKeyStatus,
  showToast,
}: UseSecurityActionsOptions): UseSecurityActionsReturn {
  const router = useRouter();
  const [exportedKey, setExportedKey] = useState<string>('');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [deleteAccountConfirmText, setDeleteAccountConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleExportKey = async () => {
    if (!encryptionKey) {
      showToast('No encryption key found', 'error');
      return;
    }

    if (!userPassword) {
      showToast('User password not available', 'error');
      return;
    }

    if (!userId) {
      showToast('User ID not available', 'error');
      return;
    }

    try {
      // Export all keys (master + all resume keys) for backup
      const exportData = await exportAllKeys(userPassword, userId);
      setExportedKey(JSON.stringify(exportData, null, 2));
      setShowKey(true);

      const keyCount = Object.keys(exportData).length;
      const resumeKeyCount = keyCount - 1; // Subtract master key
      showToast(
        `Exported ${keyCount} key${keyCount !== 1 ? 's' : ''} (1 master + ${resumeKeyCount} resume key${
          resumeKeyCount !== 1 ? 's' : ''
        })`,
        'success'
      );
    } catch (error) {
      // SECURITY: Log only non-sensitive metadata, not full error object
      console.error('Failed to export keys', {
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
        timestamp: new Date().toISOString(),
      });
      showToast('Failed to export encryption keys', 'error');
    }
  };

  const handleCopyKey = () => {
    const success = copyToClipboard(exportedKey);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('Failed to copy encryption key', 'error');
    }
  };

  const handleDeleteKey = async () => {
    if (deleteConfirmText !== 'DELETE') {
      showToast('Please type DELETE to confirm', 'error');
      return;
    }

    if (!userId) {
      showToast('User ID not available', 'error');
      return;
    }

    try {
      // Delete all encryption keys (master + all per-resume shareable keys)
      await deleteAllKeysSecurely(userId);
      await refreshKeyStatus();
      showToast('All encryption keys deleted successfully', 'success');
      router.push('/dashboard');
    } catch (error) {
      // SECURITY: Log only non-sensitive metadata, not full error object
      console.error('Failed to delete keys', {
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
        timestamp: new Date().toISOString(),
      });
      showToast('Failed to delete encryption keys', 'error');
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteAccountConfirmText !== 'DELETE MY ACCOUNT') {
      showToast('Please type DELETE MY ACCOUNT to confirm', 'error');
      return;
    }

    if (!userId) {
      showToast('User ID not available', 'error');
      return;
    }

    setIsDeleting(true);
    try {
      // Delete all user data from the database and mark Stack Auth account for deletion
      const response = await fetch('/api/account', {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete account');
      }

      // Delete all encryption keys from browser storage (master + all per-resume shareable keys)
      await deleteAllKeysSecurely(userId);

      showToast('Account data deleted. Your account will be permanently removed in 30 days.', 'success');

      // Redirect to sign out page
      window.location.href = '/handler/signout';
    } catch (error) {
      // SECURITY: Log only non-sensitive metadata, not full error object
      console.error('Failed to delete account', {
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
        timestamp: new Date().toISOString(),
      });
      showToast('Failed to delete account', 'error');
      setIsDeleting(false);
    }
  };

  return {
    exportedKey,
    setExportedKey,
    showKey,
    setShowKey,
    copied,
    showDeleteConfirm,
    setShowDeleteConfirm,
    deleteConfirmText,
    setDeleteConfirmText,
    showDeleteAccountConfirm,
    setShowDeleteAccountConfirm,
    deleteAccountConfirmText,
    setDeleteAccountConfirmText,
    isDeleting,
    handleExportKey,
    handleCopyKey,
    handleDeleteKey,
    handleDeleteAccount,
  };
}

