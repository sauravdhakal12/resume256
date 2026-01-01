'use client';

import { useEncryption } from '@/lib/crypto/encryption-context';
import { useToast } from '@/components/ui/notifications/ToastContainer';
import { useSecurityActions } from '@/features/dashboard/hooks/use-security-actions';
import { useDashboardState } from '@/features/dashboard/context/dashboard-state-context';

export default function SecuritySettingsPage() {
  const { encryptionKey, refreshKeyStatus, userPassword, userId } = useEncryption();
  const { showToast } = useToast();
  const { setResumes, setHasExistingResumes, setLoading, updateResumesView } = useDashboardState();

  const {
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
  } = useSecurityActions({
    encryptionKey,
    userPassword,
    userId,
    refreshKeyStatus,
    showToast,
    setResumes,
    setHasExistingResumes,
    setLoading,
    updateResumesView,
  });

  return (
    <div className="space-y-8">
      {/* Premium heading with gradient */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-hover via-brand-secondary to-brand-tertiary">
            Security
          </span>
          <span className="text-gray-800 dark:text-gray-100"> Settings</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Manage your encryption keys and account security
        </p>
      </div>

      {/* Export Key */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-brand-primary/10 dark:border-gray-700 p-8 mb-8 overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-bl-full"></div>
        <h2 className="relative text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Export Encryption Keys
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
          Export all your encryption keys (master key + keys for shareable resumes) to back them up or use them on another device.
          Store them securely in a password manager.
        </p>

        {!showKey ? (
          <button
            onClick={handleExportKey}
            className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-brand-primary-hover to-brand-secondary rounded-xl hover:from-brand-primary-hover hover:to-brand-secondary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Export Keys
          </button>
        ) : (
          <div>
            <div className="bg-gradient-to-r from-warning/5 to-warning/5 dark:from-warning-hover/20 dark:to-warning-hover/20 border-2 border-warning/30 dark:border-warning-hover rounded-xl p-5 mb-6 backdrop-blur-sm shadow-lg">
              <div className="flex">
                <svg
                  className="w-6 h-6 text-warning-hover dark:text-warning mr-3 flex-shrink-0"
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
                  <p className="text-base font-bold text-warning-hover dark:text-warning/20">
                    Keep this key secure!
                  </p>
                  <p className="text-sm text-warning-hover dark:text-warning/30 mt-1">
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
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl font-mono text-sm bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand-primary focus:border-transparent shadow-inner"
              />
              <button
                onClick={handleCopyKey}
                className="absolute top-3 right-3 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            </div>

            <button
              onClick={() => {
                setShowKey(false);
                setExportedKey('');
              }}
              className="mt-5 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-bold transition-colors"
            >
              Hide Key
            </button>
          </div>
        )}
      </div>

      {/* Danger Zone - Delete Key & Account */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-danger/20 dark:border-danger-hover p-8 overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-danger/10 to-brand-quaternary/10 rounded-bl-full"></div>

        <h2 className="relative text-2xl font-bold text-danger-hover dark:text-danger mb-4">Danger Zone</h2>



        {/* Delete Encryption Key Section */}
        <div className="mb-8 pb-8 border-b-2 border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">Delete Encryption Key</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            Deleting your encryption key will prevent you from accessing your encrypted
            resume data. This action cannot be undone.
          </p>

          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Encryption Key
            </button>
          ) : (
            <div className="space-y-5">
              <div className="bg-gradient-to-r from-danger/5 to-brand-quaternary/5 dark:from-danger-hover/20 dark:to-brand-quaternary-hover/20 border-2 border-danger/30 dark:border-danger-hover rounded-xl p-5 backdrop-blur-sm shadow-lg">
                <p className="text-base font-bold text-danger-hover dark:text-danger/20 mb-2">
                  ⚠️ Warning: This will permanently delete your encryption key!
                </p>
                <p className="text-sm text-danger-hover dark:text-danger/30">
                  You will lose access to all encrypted resume data. Make sure you have
                  exported your key before proceeding.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="deleteKeyConfirm"
                  checked={deleteConfirmChecked}
                  onChange={(e) => setDeleteConfirmChecked(e.target.checked)}
                  className="w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 text-danger-hover focus:ring-2 focus:ring-danger cursor-pointer"
                />
                <label htmlFor="deleteKeyConfirm" className="text-sm font-bold text-gray-700 dark:text-gray-300 cursor-pointer">
                  I understand this will permanently delete my encryption key and I cannot recover my encrypted resume data
                </label>
              </div>

              <div className="flex space-x-3 mt-5">
                <button
                  onClick={handleDeleteKey}
                  disabled={!deleteConfirmChecked}
                  className="px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg disabled:transform-none"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteConfirmChecked(false);
                  }}
                  className="px-6 py-3 text-base font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Delete All Resumes Section */}
        <div className="mb-8 pb-8 border-b-2 border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">Delete All Resumes</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            Permanently delete all your resumes and their associated share links. Your encryption keys and account will remain intact.
          </p>

          {!showDeleteResumesConfirm ? (
            <button
              onClick={() => setShowDeleteResumesConfirm(true)}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete All Resumes
            </button>
          ) : (
            <div className="space-y-5">
              <div className="bg-gradient-to-r from-danger/5 to-brand-quaternary/5 dark:from-danger-hover/20 dark:to-brand-quaternary-hover/20 border-2 border-danger/30 dark:border-danger-hover rounded-xl p-5 backdrop-blur-sm shadow-lg">
                <p className="text-base font-bold text-danger-hover dark:text-danger/20 mb-2">
                  ⚠️ Warning: This will permanently delete all your resumes!
                </p>
                <p className="text-sm text-danger-hover dark:text-danger/30">
                  All your resumes and their share links will be permanently deleted. This action cannot be undone.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="deleteResumesConfirm"
                  checked={deleteResumesConfirmChecked}
                  onChange={(e) => setDeleteResumesConfirmChecked(e.target.checked)}
                  disabled={isDeleting}
                  className="w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 text-danger-hover focus:ring-2 focus:ring-danger cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                />
                <label htmlFor="deleteResumesConfirm" className="text-sm font-bold text-gray-700 dark:text-gray-300 cursor-pointer">
                  I understand this will permanently delete all my resumes and share links
                </label>
              </div>

              <div className="flex space-x-3 mt-5">
                <button
                  onClick={handleDeleteAllResumes}
                  disabled={!deleteResumesConfirmChecked || isDeleting}
                  className="px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg disabled:transform-none"
                >
                  {isDeleting ? 'Deleting...' : 'Confirm Delete All Resumes'}
                </button>
                <button
                  onClick={() => {
                    setShowDeleteResumesConfirm(false);
                    setDeleteResumesConfirmChecked(false);
                  }}
                  disabled={isDeleting}
                  className="px-6 py-3 text-base font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Delete Account Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">Delete Account</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            Permanently delete your account and all associated data. This will delete:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 mb-6 list-disc list-inside space-y-2 ml-2">
            <li>All your resumes and their content</li>
            <li>All share links</li>
            <li>Your encryption keys</li>
            <li>All other account data</li>
          </ul>

          {!showDeleteAccountConfirm ? (
            <button
              onClick={() => setShowDeleteAccountConfirm(true)}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
              </svg>
              Delete Account
            </button>
          ) : (
            <div className="space-y-5">
              <div className="bg-gradient-to-r from-danger/5 to-brand-quaternary/5 dark:from-danger-hover/20 dark:to-brand-quaternary-hover/20 border-2 border-danger/30 dark:border-danger-hover rounded-xl p-5 backdrop-blur-sm shadow-lg">
                <p className="text-base font-bold text-danger-hover dark:text-danger/20 mb-2">
                  ⚠️ Warning: This will permanently delete your account and all data!
                </p>
                <p className="text-sm text-danger-hover dark:text-danger/30">
                  This action is irreversible. All your resumes, share links, and encryption keys will be permanently deleted.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="deleteAccountConfirm"
                  checked={deleteAccountConfirmChecked}
                  onChange={(e) => setDeleteAccountConfirmChecked(e.target.checked)}
                  disabled={isDeleting}
                  className="w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 text-danger-hover focus:ring-2 focus:ring-danger cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                />
                <label htmlFor="deleteAccountConfirm" className="text-sm font-bold text-gray-700 dark:text-gray-300 cursor-pointer">
                  I understand this will permanently delete my account and all associated data
                </label>
              </div>

              <div className="flex space-x-3 mt-5">
                <button
                  onClick={handleDeleteAccount}
                  disabled={!deleteAccountConfirmChecked || isDeleting}
                  className="px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-danger-hover to-brand-quaternary-hover rounded-xl hover:from-danger-hover hover:to-brand-quaternary-hover transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg disabled:transform-none"
                >
                  {isDeleting ? 'Deleting...' : 'Confirm Delete Account'}
                </button>
                <button
                  onClick={() => {
                    setShowDeleteAccountConfirm(false);
                    setDeleteAccountConfirmChecked(false);
                  }}
                  disabled={isDeleting}
                  className="px-6 py-3 text-base font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>


    </div>
  );
}

