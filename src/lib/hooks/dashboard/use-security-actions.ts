import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { exportAllKeys, deleteAllKeysSecurely } from '@/lib/crypto/secure-key-storage';
import { copyToClipboard } from '@/lib/utils/clipboard';
import { ResumeListItem } from '@/lib/types';

interface ResumesViewState {
  includeArchived: boolean;
  activeTab?: 'all' | 'archived';
  scrollPosition?: number;
  resumes: ResumeListItem[];
  loading: boolean;
  hasExistingResumes: boolean;
  checkingResumes: boolean;
  lastFetchKey?: string;
}

interface UseSecurityActionsOptions {
  encryptionKey: CryptoKey | null;
  userPassword: string | null;
  userId: string | null;
  refreshKeyStatus: () => Promise<void>;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  setResumes: (resumesOrUpdater: ResumeListItem[] | ((prev: ResumeListItem[]) => ResumeListItem[])) => void;
  setHasExistingResumes: (hasExisting: boolean) => void;
  setLoading: (loading: boolean) => void;
  updateResumesView: (updates: Partial<ResumesViewState>) => void;
}

interface UseSecurityActionsReturn {
  exportedKey: string;
  setExportedKey: (key: string) => void;
  showKey: boolean;
  setShowKey: (show: boolean) => void;
  copied: boolean;
  showDeleteConfirm: boolean;
  setShowDeleteConfirm: (show: boolean) => void;
  deleteConfirmChecked: boolean;
  setDeleteConfirmChecked: (checked: boolean) => void;
  showDeleteResumesConfirm: boolean;
  setShowDeleteResumesConfirm: (show: boolean) => void;
  deleteResumesConfirmChecked: boolean;
  setDeleteResumesConfirmChecked: (checked: boolean) => void;
  showDeleteAccountConfirm: boolean;
  setShowDeleteAccountConfirm: (show: boolean) => void;
  deleteAccountConfirmChecked: boolean;
  setDeleteAccountConfirmChecked: (checked: boolean) => void;
  isDeleting: boolean;
  handleExportKey: () => Promise<void>;
  handleCopyKey: () => void;
  handleDeleteKey: () => Promise<void>;
  handleDeleteAllResumes: () => Promise<void>;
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
  setResumes,
  setHasExistingResumes,
  setLoading,
  updateResumesView,
}: UseSecurityActionsOptions): UseSecurityActionsReturn {
  const router = useRouter();
  const [exportedKey, setExportedKey] = useState<string>('');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmChecked, setDeleteConfirmChecked] = useState(false);
  const [showDeleteResumesConfirm, setShowDeleteResumesConfirm] = useState(false);
  const [deleteResumesConfirmChecked, setDeleteResumesConfirmChecked] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [deleteAccountConfirmChecked, setDeleteAccountConfirmChecked] = useState(false);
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
    if (!deleteConfirmChecked) {
      showToast('Please confirm by checking the checkbox', 'error');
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

  const handleDeleteAllResumes = async () => {
    if (!deleteResumesConfirmChecked) {
      showToast('Please confirm by checking the checkbox', 'error');
      return;
    }

    if (!userId) {
      showToast('User ID not available', 'error');
      return;
    }

    setIsDeleting(true);
    try {
      // Delete all resumes from the database
      const response = await fetch('/api/resumes/bulk-delete', {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete resumes');
      }

      // Delete all per-resume encryption keys from browser storage
      const { getAllResumeKeyIds, deleteResumeKeySecurely } = await import('@/lib/crypto/secure-key-storage');
      const resumeKeyIds = await getAllResumeKeyIds(userId);

      for (const resumeId of resumeKeyIds) {
        try {
          await deleteResumeKeySecurely(resumeId, userId);
        } catch (error) {
          // Key might not exist, continue with others
          console.debug('Resume key cleanup', {
            errorType: error instanceof Error ? error.constructor.name : 'Unknown',
            timestamp: new Date().toISOString(),
          });
        }
      }

      showToast('All resumes deleted successfully', 'success');

      // Reset confirmation state
      setShowDeleteResumesConfirm(false);
      setDeleteResumesConfirmChecked(false);

      // Clear dashboard state before redirecting to prevent showing stale data
      // Set loading first to show spinner instead of empty state flash
      setLoading(true);
      // Clear lastFetchKey to force refetch when dashboard loads
      updateResumesView({ lastFetchKey: '' });
      // Clear resumes and hasExistingResumes
      setResumes([]);
      setHasExistingResumes(false);

      // Redirect to dashboard
      router.push('/dashboard');
    } catch (error) {
      // SECURITY: Log only non-sensitive metadata, not full error object
      console.error('Failed to delete resumes', {
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
        timestamp: new Date().toISOString(),
      });
      showToast('Failed to delete resumes', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!deleteAccountConfirmChecked) {
      showToast('Please confirm by checking the checkbox', 'error');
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
    deleteConfirmChecked,
    setDeleteConfirmChecked,
    showDeleteResumesConfirm,
    setShowDeleteResumesConfirm,
    deleteResumesConfirmChecked,
    setDeleteResumesConfirmChecked,
    showDeleteAccountConfirm,
    setShowDeleteAccountConfirm,
    deleteAccountConfirmChecked,
    setDeleteAccountConfirmChecked,
    isDeleting,
    handleExportKey,
    handleCopyKey,
    handleDeleteKey,
    handleDeleteAllResumes,
    handleDeleteAccount,
  };
}

