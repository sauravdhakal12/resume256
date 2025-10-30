'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import { ResumeContent } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ToastContainer';

export default function NewResumePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [importedContent, setImportedContent] = useState<ResumeContent | null>(null);
  const [showImportNotice, setShowImportNotice] = useState(false);
  const [isShareable, setIsShareable] = useState(false);
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();

  useEffect(() => {
    // Check if we're coming from import
    const isImported = searchParams.get('imported') === 'true';
    if (isImported) {
      const storedContent = sessionStorage.getItem('importedResumeContent');
      if (storedContent) {
        try {
          const content = JSON.parse(storedContent);
          setImportedContent(content);
          setShowImportNotice(true);

          // Auto-fill title from name if available
          if (content.contact?.name) {
            setTitle(`${content.contact.name} - Resume`);
          }

          // Clear from sessionStorage
          sessionStorage.removeItem('importedResumeContent');
        } catch (error) {
          console.error('Error parsing imported content:', error);
        }
      }
    }
  }, [searchParams]);

  const handleSave = async (content: ResumeContent) => {
    if (!title.trim()) {
      showToast('Please enter a resume title', 'error');
      return;
    }

    if (!isShareable && !hasKey) {
      showToast('Encryption key not found. Please refresh the page.', 'error');
      return;
    }

    setSaving(true);
    try {
      const result = await createEncryptedResume(title, content, undefined, isShareable);

      // If shareable, copy the share URL with the encryption key
      if (isShareable && result.encryptionKey) {
        const shareUrl = `${window.location.origin}/r/${result.private_token}#${result.encryptionKey}`;
        await navigator.clipboard.writeText(shareUrl);
        showToast('Resume created! Share URL copied to clipboard.', 'success');
      } else {
        showToast('Resume created successfully!', 'success');
      }

      router.push('/admin');
    } catch (error) {
      console.error('Error creating resume:', error);
      showToast('Failed to create resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {showImportNotice && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <div className="flex-1">
              <h3 className="font-medium text-green-900 dark:text-green-300">Resume imported successfully!</h3>
              <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                Review the imported data below and make any necessary edits before saving.
              </p>
            </div>
            <button
              onClick={() => setShowImportNotice(false)}
              className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Create New Resume</h2>
        <input
          type="text"
          placeholder="Resume Title (e.g., Software Engineer - Tech Company)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 mb-4"
          required
        />

        <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <input
            type="checkbox"
            id="shareable"
            checked={isShareable}
            onChange={(e) => setIsShareable(e.target.checked)}
            className="mt-1 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="shareable" className="flex-1 text-sm">
            <span className="font-medium text-gray-900 dark:text-gray-100">🔗 Make this resume shareable</span>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Generate a unique encryption key for this resume that can be shared via URL.
              Anyone with the link will be able to view the resume.
              The encryption key will be included in the URL fragment (never sent to the server).
            </p>
          </label>
        </div>
      </div>

      {saving ? (
        <div className="text-center py-12">
          <div className="text-gray-600 dark:text-gray-400">Saving resume...</div>
        </div>
      ) : (
        <ResumeEditor
          onSave={handleSave}
          onCancel={handleCancel}
          initialContent={importedContent || undefined}
        />
      )}
    </div>
  );
}

