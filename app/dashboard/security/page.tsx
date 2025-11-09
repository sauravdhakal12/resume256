'use client';

import { useState } from 'react';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { exportEncryptionKey } from '@/lib/crypto/encryption';
import { deleteAllKeysSecurely, exportAllKeys } from '@/lib/crypto/secure-key-storage';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/components/ToastContainer';
import { copyToClipboard } from '@/lib/utils/clipboard';

export default function SecuritySettingsPage() {
  const { encryptionKey, refreshKeyStatus, userPassword, userId } = useEncryption();
  const [exportedKey, setExportedKey] = useState<string>('');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [deleteAccountConfirmText, setDeleteAccountConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const { showToast } = useToast();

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
        `Exported ${keyCount} key${keyCount !== 1 ? 's' : ''} (1 master + ${resumeKeyCount} resume key${resumeKeyCount !== 1 ? 's' : ''})`,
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

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center"
        >
          <svg
            className="w-5 h-5 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">Security Settings</h1>

      {/* Export Key */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Export Encryption Keys
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Export all your encryption keys (master key + keys for shareable resumes) to back them up or use them on another device.
          Store them securely in a password manager.
        </p>

        {!showKey ? (
          <button
            onClick={handleExportKey}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Export Keys
          </button>
        ) : (
          <div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4">
              <div className="flex">
                <svg
                  className="w-5 h-5 text-yellow-600 dark:text-yellow-500 mr-2 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                    Keep this key secure!
                  </p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-400">
                    Anyone with this key can decrypt your resume data.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={exportedKey}
                readOnly
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              />
              <button
                onClick={handleCopyKey}
                className="absolute top-2 right-2 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1 rounded border border-gray-300 dark:border-gray-600 text-sm transition-colors"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <button
              onClick={() => {
                setShowKey(false);
                setExportedKey('');
              }}
              className="mt-4 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium"
            >
              Hide Key
            </button>
          </div>
        )}
      </div>

      {/* Danger Zone - Delete Key & Account */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-red-200 dark:border-red-800 p-6">
        <h2 className="text-xl font-semibold text-red-900 dark:text-red-400 mb-4">Danger Zone</h2>

        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
          <p className="text-sm text-red-700 dark:text-red-400">
            These actions cannot be undone. Make sure you have exported any data you want to keep before proceeding.
          </p>
        </div>

        {/* Delete Encryption Key Section */}
        <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">Delete Encryption Key</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Deleting your encryption key will prevent you from accessing your encrypted
            resume data. This action cannot be undone.
          </p>

          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Delete Encryption Key
            </button>
          ) : (
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800 dark:text-red-300 mb-2">
                  ⚠️ Warning: This will permanently delete your encryption key!
                </p>
                <p className="text-sm text-red-700 dark:text-red-400">
                  You will lose access to all encrypted resume data. Make sure you have
                  exported your key before proceeding.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type <span className="font-mono font-bold">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                  placeholder="DELETE"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleDeleteKey}
                  disabled={deleteConfirmText !== 'DELETE'}
                  className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteConfirmText('');
                  }}
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Delete Account Section */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">Delete Account</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Permanently delete your account and all associated data. This will delete:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 mb-4 list-disc list-inside space-y-1">
            <li>All your resumes and their content</li>
            <li>All share links</li>
            <li>Your encryption keys</li>
            <li>All other account data</li>
          </ul>

          {!showDeleteAccountConfirm ? (
            <button
              onClick={() => setShowDeleteAccountConfirm(true)}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Delete Account
            </button>
          ) : (
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800 dark:text-red-300 mb-2">
                  ⚠️ Warning: This will permanently delete your account and all data!
                </p>
                <p className="text-sm text-red-700 dark:text-red-400">
                  This action is irreversible. All your resumes, share links, and encryption keys will be permanently deleted.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type <span className="font-mono font-bold">DELETE MY ACCOUNT</span> to confirm
                </label>
                <input
                  type="text"
                  value={deleteAccountConfirmText}
                  onChange={(e) => setDeleteAccountConfirmText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                  placeholder="DELETE MY ACCOUNT"
                  disabled={isDeleting}
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleDeleteAccount}
                  disabled={deleteAccountConfirmText !== 'DELETE MY ACCOUNT' || isDeleting}
                  className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? 'Deleting...' : 'Confirm Delete Account'}
                </button>
                <button
                  onClick={() => {
                    setShowDeleteAccountConfirm(false);
                    setDeleteAccountConfirmText('');
                  }}
                  disabled={isDeleting}
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Information */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="text-sm font-medium text-blue-900 dark:text-blue-300 mb-2">
          About Encryption
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
          <li>• Your data is encrypted using AES-256-GCM encryption</li>
          <li>• The encryption key is stored only in your browser</li>
          <li>• The server never has access to your unencrypted data</li>
          <li>• You must import your key on each device you use</li>
          <li>• Keep your encryption key backed up in a secure location</li>
        </ul>
      </div>
    </div>
  );
}

