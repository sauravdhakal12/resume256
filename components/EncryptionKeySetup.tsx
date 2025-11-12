'use client';

import { useState, useEffect } from 'react';
import { useEncryption } from '@/lib/crypto/encryption-context';
import {
  generateEncryptionKey,
  exportEncryptionKey,
  importEncryptionKey,
  validateEncryptionKey,
  isCryptoSupported,
} from '@/lib/crypto/encryption';
import {
  storeMasterKeySecurely,
  storeResumeKeySecurely,
  deriveUserPassword,
} from '@/lib/crypto/secure-key-storage';
import { copyToClipboard } from '@/lib/utils/clipboard';
import Loading from '@/components/Loading';

interface EncryptionKeySetupProps {
  onComplete: () => void;
  onCancel?: () => void;
  inline?: boolean;
  hasExistingResumes?: boolean;
}

export default function EncryptionKeySetup({
  onComplete,
  onCancel,
  inline = false,
  hasExistingResumes = false,
}: EncryptionKeySetupProps) {
  const { refreshKeyStatus } = useEncryption();
  const [userId, setUserId] = useState<string | null>(null);
  const [mode, setMode] = useState<'choice' | 'generate' | 'import'>('choice');
  const [generatedKey, setGeneratedKey] = useState<string>('');
  const [importKeyValue, setImportKeyValue] = useState<string>('');
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Get userId from API
  useEffect(() => {
    fetch('/api/account')
      .then(res => res.json())
      .then(data => {
        if (data.user?.id) {
          setUserId(data.user.id);
        }
      })
      .catch(() => {
        setError('Failed to get user information');
      });
  }, []);

  // Wrapper component for inline vs overlay display
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    if (inline) {
      return (
        <div className="flex items-center justify-center min-h-[60vh]">
          {children}
        </div>
      );
    }
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        {children}
      </div>
    );
  };

  // Check if Web Crypto API is supported
  if (!isCryptoSupported()) {
    return (
      <Wrapper>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-red-600 dark:text-red-400"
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
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Browser Not Supported
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your browser does not support the Web Crypto API required for encryption.
              Please use a modern browser like Chrome, Firefox, Safari, or Edge.
            </p>
            {onCancel && (
              <button
                onClick={onCancel}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Go Back
              </button>
            )}
          </div>
        </div>
      </Wrapper>
    );
  }

  const handleGenerateKey = async () => {
    if (!userId) {
      setError('User session not available. Please sign in again.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      // Generate new encryption key
      const key = await generateEncryptionKey();

      // Derive password from user ID + device UUID
      const password = await deriveUserPassword(userId);

      // Store key securely (encrypted with password)
      await storeMasterKeySecurely(key, password, userId);

      // Export the key for backup (unencrypted format for user to save)
      const exportedKey = await exportEncryptionKey(key);
      // Format as JSON for consistency with exportAllKeys format
      const exportData = {
        'master-encryption-key': exportedKey
      };
      setGeneratedKey(JSON.stringify(exportData));
      setMode('generate');
    } catch {
      setError('Failed to generate encryption key. Please try again.');
      // SECURITY: Don't log error - could contain sensitive key material
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmGenerate = async () => {
    if (!confirmed) {
      setError('Please confirm that you have saved your encryption key.');
      return;
    }

    // Refresh the encryption context to load the newly stored key
    await refreshKeyStatus();

    // Key is already stored in handleGenerateKey, just complete
    onComplete();
  };

  const handleImportKey = async () => {
    if (!importKeyValue.trim()) {
      setError('Please enter your encryption key.');
      return;
    }

    if (!userId) {
      setError('User session not available. Please sign in again.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      // Derive password from user ID + device UUID
      const password = await deriveUserPassword(userId);

      // Try to parse as JSON (new format with per-resume keys)
      try {
        const parsed = JSON.parse(importKeyValue.trim());

        // Import master key
        if (parsed['master-encryption-key']) {
          const key = await importEncryptionKey(parsed['master-encryption-key']);
          const isValid = await validateEncryptionKey(key);

          if (!isValid) {
            setError('Invalid encryption key format. Please check and try again.');
            setLoading(false);
            return;
          }

          // Store key securely (encrypted with password)
          await storeMasterKeySecurely(key, password, userId);
        }

        // Import all resume keys (format: resume-key-{resumeId})
        let resumeKeyCount = 0;
        for (const [keyName, keyValue] of Object.entries(parsed)) {
          if (keyName.startsWith('resume-key-') && typeof keyValue === 'string') {
            const resumeId = keyName.replace('resume-key-', '');
            try {
              const key = await importEncryptionKey(keyValue);
              const isValid = await validateEncryptionKey(key);

              if (isValid) {
                await storeResumeKeySecurely(resumeId, key, password, userId);
                resumeKeyCount++;
              }
            } catch (error) {
              console.error(`Failed to import resume key for ${resumeId}:`, error);
              // Continue importing other keys even if one fails
            }
          }
        }

        console.log(`Imported ${resumeKeyCount} resume key(s)`);

        // Refresh the encryption context to load the newly stored key
        await refreshKeyStatus();
        onComplete();
        return;
      } catch (jsonError) {
        // If that fails, try importing as a single master key (legacy format - plain base64)
        console.log('Attempting legacy single key import...');
        const key = await importEncryptionKey(importKeyValue.trim());
        const isValid = await validateEncryptionKey(key);

        if (!isValid) {
          setError('Invalid encryption key format. Please check and try again.');
          setLoading(false);
          return;
        }

        // Store key securely (encrypted with password)
        await storeMasterKeySecurely(key, password, userId);

        // Refresh the encryption context to load the newly stored key
        await refreshKeyStatus();
        onComplete();
      }
    } catch {
      setError('Failed to import encryption key. Please check the key and try again.');
      // SECURITY: Don't log error - could contain sensitive key material
    } finally {
      setLoading(false);
    }
  };

  const handleCopyKey = () => {
    const success = copyToClipboard(generatedKey);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (mode === 'choice') {
    return (
      <Wrapper>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="mx-auto w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Secure Your Resumes
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Your resume data will be encrypted in your browser before being sent to the server.
              You need an encryption key to access your data.
            </p>
          </div>

          {hasExistingResumes && (
            <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg">
              <div className="flex items-start gap-2">
                <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-sm font-bold text-yellow-900 dark:text-yellow-100 mb-1">
                    ⚠️ You have existing resumes!
                  </p>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <strong>Do NOT generate a new key.</strong> Import your existing key to access your resumes.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => setMode('import')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Import Existing Key
            </button>

            {!hasExistingResumes && (
              <button
                onClick={handleGenerateKey}
                disabled={loading}
                className="w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loading size="xs" color="text-gray-700 dark:text-gray-200" />
                    <span>Generating...</span>
                  </>
                ) : (
                  'Generate New Key'
                )}
              </button>
            )}

            {hasExistingResumes && (
              <details className="w-full">
                <summary className="cursor-pointer text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium py-2 text-center">
                  Advanced: Generate New Key (Not Recommended)
                </summary>
                <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-xs text-red-800 dark:text-red-200 mb-2">
                    ⚠️ <strong>Warning:</strong> This will make your existing resumes permanently inaccessible!
                  </p>
                  <button
                    onClick={handleGenerateKey}
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 text-sm"
                  >
                    {loading ? 'Generating...' : 'I Understand - Generate New Key'}
                  </button>
                </div>
              </details>
            )}

            {onCancel && (
              <button
                onClick={onCancel}
                className="w-full text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium py-2 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}
        </div>
      </Wrapper>
    );
  }

  if (mode === 'generate') {
    return (
      <Wrapper>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-2xl w-full">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Save Your Encryption Key
          </h2>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
            <div className="flex">
              <svg
                className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0"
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
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                  Important: Save this key securely!
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  If you lose this key, you will not be able to access your encrypted resume data.
                  Store it in a password manager or secure location.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Encryption Key
            </label>
            <div className="relative">
              <textarea
                value={generatedKey}
                readOnly
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-gray-50 dark:bg-gray-700 dark:text-gray-200"
              />
              <button
                onClick={handleCopyKey}
                className="absolute top-2 right-2 bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200 px-3 py-1 rounded border border-gray-300 dark:border-gray-500 text-sm transition-colors"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                I have saved my encryption key in a secure location
              </span>
            </label>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={handleConfirmGenerate}
              disabled={loading || !confirmed}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Setting up...' : 'Continue'}
            </button>
            <button
              onClick={() => {
                setMode('choice');
                setGeneratedKey('');
                setConfirmed(false);
                setError('');
              }}
              disabled={loading}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </Wrapper>
    );
  }

  if (mode === 'import') {
    return (
      <Wrapper>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Import Encryption Key
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Enter your encryption key to access your encrypted resume data.
          </p>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Encryption Key
            </label>
            <textarea
              value={importKeyValue}
              onChange={(e) => setImportKeyValue(e.target.value)}
              rows={4}
              placeholder="Paste your encryption key here..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={handleImportKey}
              disabled={loading || !importKeyValue.trim()}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loading size="xs" color="text-white" />
                  <span>Importing...</span>
                </>
              ) : (
                'Import Key'
              )}
            </button>
            <button
              onClick={() => {
                setMode('choice');
                setImportKeyValue('');
                setError('');
              }}
              disabled={loading}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </Wrapper>
    );
  }

  return null;
}

