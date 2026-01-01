'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { parseJsonFile } from '@/features/resume/utils/json-export-import';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useToast } from '@/components/ui/notifications/ToastContainer';
import EncryptionKeySetup from '@/features/resume/components/security/EncryptionKeySetup';

export default function ImportJsonPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { userPassword, refreshKeyStatus } = useEncryption();
  const { showToast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/json' || droppedFile.name.endsWith('.json')) {
        setFile(droppedFile);
        setError('');
      } else {
        setError('Please upload a JSON file');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/json' || selectedFile.name.endsWith('.json')) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a JSON file');
      }
    }
  };

  const handleImport = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    if (!hasKey || !userPassword) {
      setError('Please set up your encryption key first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await parseJsonFile(file);

      if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to parse JSON file');
      }

      const { title, content, theme, colorScheme } = result.data.resume;

      // Create the resume directly via API
      const newResume = await createEncryptedResume(
        title + ' (Imported)',
        content,
        theme,
        false, // not shareable
        colorScheme || undefined
      );

      if (newResume) {
        showToast('Resume imported successfully!', 'success');
        // Redirect to dashboard to see the new resume
        router.push('/dashboard');
      } else {
        throw new Error('Failed to create resume');
      }
    } catch (err) {
      console.error('[Import JSON] Error:', err);
      setError(err instanceof Error ? err.message : 'Failed to import resume');
    } finally {
      setLoading(false);
    }
  };

  // Show encryption key setup if user doesn't have a key
  if (!hasKey) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-6">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100 tracking-tight">
            Import Resume from JSON
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Before importing, you need to set up your encryption key to securely store your resume data.
          </p>
        </div>
        <EncryptionKeySetup 
          onComplete={refreshKeyStatus}
          hasExistingResumes={false}
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100 tracking-tight">
          Import Resume from JSON
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Upload a Resume256 JSON file to import your resume data. This file should have been exported 
          from Resume256 using the JSON export feature.
        </p>

        {error && (
          <div className="mb-6 p-4 bg-danger/5 dark:bg-danger-hover/30 border border-danger/20 dark:border-danger-hover rounded-lg text-danger-hover dark:text-danger/30">
            {error}
          </div>
        )}

        {/* Drag and Drop Area */}
        <div
          className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-brand-accent bg-brand-accent-bg/30 dark:bg-brand-accent-bg-dark/30'
              : 'border-gray-300 dark:border-gray-600 hover:border-brand-accent dark:hover:border-brand-accent'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={loading}
          />

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-accent to-info rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                />
              </svg>
            </div>

            <div>
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
                {file ? file.name : 'Drop your JSON file here'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                or click to browse
              </p>
            </div>

            <div className="text-xs text-gray-400 dark:text-gray-500">
              Accepts .json files (max 5MB)
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-info-bg dark:bg-info-bg/20 border border-info/20 rounded-lg">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-info flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="text-sm text-gray-700 dark:text-gray-300">
              <p className="font-medium mb-1">Resume256 JSON Format</p>
              <p className="text-gray-600 dark:text-gray-400">
                This feature only supports JSON files exported from Resume256. 
                The import will preserve your resume content, theme, and color scheme.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={handleImport}
            disabled={!file || loading}
            className="flex-1 bg-gradient-to-r from-brand-accent to-brand-primary text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Importing...
              </span>
            ) : (
              'Import Resume'
            )}
          </button>

          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg font-medium border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
