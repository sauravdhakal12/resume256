'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import { Resume, ResumeContent } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ToastContainer';

export default function EditResumePage() {
  const router = useRouter();
  const params = useParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { fetchEncryptedResume, updateEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();

  useEffect(() => {
    if (hasKey) {
      fetchResume();
    }
  }, [hasKey]);

  const fetchResume = async () => {
    try {
      const data = await fetchEncryptedResume(params.id as string);
      setResume(data);
      setTitle(data.title);
    } catch (error) {
      console.error('Error fetching resume:', error);
      alert('Failed to load resume: ' + (error instanceof Error ? error.message : 'Unknown error'));
      router.push('/admin');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (content: ResumeContent) => {
    if (!title.trim()) {
      showToast('Please enter a resume title', 'error');
      return;
    }

    if (!hasKey) {
      showToast('Encryption key not found. Please refresh the page.', 'error');
      return;
    }

    setSaving(true);
    try {
      await updateEncryptedResume(params.id as string, title, content);
      showToast('Resume updated successfully!', 'success');
      router.push('/admin');
    } catch (error) {
      console.error('Error updating resume:', error);
      showToast('Failed to update resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600 dark:text-gray-400">Loading resume...</div>
      </div>
    );
  }

  if (!resume) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="mb-2">
          <button
            type="button"
            onClick={() => router.push('/admin')}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Go back"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Edit Resume</h2>
        <input
          type="text"
          placeholder="Resume Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          required
        />
      </div>

      {saving ? (
        <div className="text-center py-12">
          <div className="text-gray-600 dark:text-gray-400">Saving changes...</div>
        </div>
      ) : (
        <ResumeEditor
          initialContent={resume.content as ResumeContent}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

