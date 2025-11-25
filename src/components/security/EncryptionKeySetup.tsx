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
import Loading from '@/components/common/Loading';
import { Textarea, Button } from '@/components/ui';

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
            <div className="mx-auto w-16 h-16 bg-danger-bg dark:bg-danger-bg-dark/30 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-danger"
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
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-normal py-2 px-4 rounded-lg transition-colors"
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
        for (const [keyName, keyValue] of Object.entries(parsed)) {
          if (keyName.startsWith('resume-key-') && typeof keyValue === 'string') {
            const resumeId = keyName.replace('resume-key-', '');
            try {
              const key = await importEncryptionKey(keyValue);
              const isValid = await validateEncryptionKey(key);

              if (isValid) {
                await storeResumeKeySecurely(resumeId, key, password, userId);
              }
            } catch (error) {
              console.error(`Failed to import resume key for ${resumeId}:`, error);
              // Continue importing other keys even if one fails
            }
          }
        }

        // Refresh the encryption context to load the newly stored key
        await refreshKeyStatus();
        onComplete();
        return;
      } catch {
        // If that fails, try importing as a single master key (legacy format - plain base64)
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
      <div className="relative text-center py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200/60 dark:border-gray-600/60 shadow-2xl overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse pointer-events-none"></div>

          {/* Floating gradient orbs */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

          <div className="relative flex flex-col items-center space-y-6">
            {/* Premium icon with animation */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-500 hover:rotate-6">
                <svg
                  className="w-14 h-14 text-white"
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
            </div>

            <div className="space-y-3 max-w-md">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                Secure Your Resumes
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-relaxed">
                Your resume data will be encrypted in your browser before being sent to the server.<br />
                You need an encryption key to access your data.
              </p>
            </div>

            {hasExistingResumes && (
              <div className="mb-2 p-4 bg-warning-bg dark:bg-warning-bg-dark/20 border-2 border-warning rounded-lg max-w-md w-full">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-sm font-bold text-foreground mb-1">
                      ⚠️ You have existing resumes!
                    </p>
                    <p className="text-sm text-foreground">
                      <strong>Do NOT generate a new key.</strong> Import your existing key to access your resumes.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 px-4 mt-2">
              <Button
                onClick={() => setMode('import')}
                variant="accent"
                size="lg"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                }
              >
                Import Existing Key
              </Button>

              {!hasExistingResumes && (
                <Button
                  onClick={handleGenerateKey}
                  variant="outline"
                  size="lg"
                  loading={loading}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  }
                >
                  Generate New Key
                </Button>
              )}

              {hasExistingResumes && (
                <details className="max-w-md w-full">
                  <summary className="cursor-pointer text-sm text-muted hover:text-foreground font-normal py-2 text-center">
                    Advanced: Generate New Key (Not Recommended)
                  </summary>
                  <div className="mt-2 p-3 bg-danger-bg dark:bg-danger-bg-dark/20 border border-danger rounded-lg">
                    <p className="text-xs text-foreground mb-2">
                      ⚠️ <strong>Warning:</strong> This will make your existing resumes permanently inaccessible!
                    </p>
                    <Button
                      onClick={handleGenerateKey}
                      variant="danger"
                      size="md"
                      fullWidth
                      loading={loading}
                    >
                      I Understand - Generate New Key
                    </Button>
                </div>
              </details>
            )}

            {onCancel && (
              <Button
                onClick={onCancel}
                variant="ghost"
                size="md"
              >
                Cancel
              </Button>
            )}

            {error && (
              <div className="mt-2 p-3 bg-danger-bg dark:bg-danger-bg-dark/30 border border-danger rounded-lg">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}
          </div>
          </div>
        </div>
    );
  }

  if (mode === 'generate') {
    return (
      <div className="relative text-center py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200/60 dark:border-gray-600/60 shadow-2xl overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse pointer-events-none"></div>

        {/* Floating gradient orbs */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative flex flex-col items-center space-y-6">
          {/* Premium icon with animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-500 hover:rotate-6">
              <svg
                className="w-14 h-14 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-3 max-w-2xl px-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              Save Your Encryption Key
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-relaxed">
              This key encrypts your resume data. Store it securely - you&apos;ll need it to access your resumes.
            </p>
          </div>

          <div className="bg-warning-bg dark:bg-warning-bg-dark/20 border-2 border-warning rounded-lg p-4 max-w-2xl w-full mx-4">
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-warning flex-shrink-0 mt-0.5"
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
              <div className="text-left">
                <p className="text-sm font-bold text-foreground mb-1">
                  Important: Save this key securely!
                </p>
                <p className="text-sm text-foreground">
                  If you lose this key, you will not be able to access your encrypted resume data.
                  Store it in a password manager or secure location.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-2xl w-full mx-4">
            <div className="relative">
              <Textarea
                label="Your Encryption Key"
                value={generatedKey}
                readOnly
                rows={4}
                fullWidth
                className="font-mono text-sm bg-gray-50 dark:bg-gray-700"
              />
              <button
                onClick={handleCopyKey}
                className="absolute top-2 right-2 bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200 px-3 py-1 rounded border border-gray-300 dark:border-gray-500 text-sm transition-colors"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="max-w-2xl w-full mx-4">
            <label className="flex items-center justify-center">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mr-2 h-4 w-4 text-brand-primary border-border rounded"
              />
              <span className="text-sm text-foreground">
                I have saved my encryption key in a secure location
              </span>
            </label>
          </div>

          {error && (
            <div className="max-w-2xl w-full mx-4 p-3 bg-danger-bg dark:bg-danger-bg-dark/30 border border-danger rounded-lg">
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 px-4">
            <Button
              onClick={handleConfirmGenerate}
              disabled={!confirmed}
              variant="accent"
              size="lg"
              loading={loading}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              }
            >
              Continue
            </Button>
            <Button
              onClick={() => {
                setMode('choice');
                setGeneratedKey('');
                setConfirmed(false);
                setError('');
              }}
              disabled={loading}
              variant="ghost"
              size="lg"
            >
              Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'import') {
    return (
      <div className="relative text-center py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200/60 dark:border-gray-600/60 shadow-2xl overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse pointer-events-none"></div>

        {/* Floating gradient orbs */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative flex flex-col items-center space-y-6">
          {/* Premium icon with animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-500 hover:rotate-6">
              <svg
                className="w-14 h-14 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-3 max-w-2xl px-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              Import Encryption Key
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-relaxed">
              Enter your encryption key to access your encrypted resume data.
            </p>
          </div>

          <div className="max-w-2xl w-full mx-4">
            <Textarea
              label="Encryption Key"
              value={importKeyValue}
              onChange={(e) => setImportKeyValue(e.target.value)}
              rows={4}
              placeholder="Paste your encryption key here..."
              fullWidth
              className="font-mono text-sm"
            />
          </div>

          {error && (
            <div className="max-w-2xl w-full mx-4 p-3 bg-danger-bg dark:bg-danger-bg-dark/30 border border-danger rounded-lg">
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 px-4">
            <Button
              onClick={handleImportKey}
              disabled={!importKeyValue.trim()}
              variant="accent"
              size="lg"
              loading={loading}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              }
            >
              Import Key
            </Button>
            <Button
              onClick={() => {
                setMode('choice');
                setImportKeyValue('');
                setError('');
              }}
              disabled={loading}
              variant="ghost"
              size="lg"
            >
              Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

