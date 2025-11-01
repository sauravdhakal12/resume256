'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import LiveResumePreview from '@/components/LiveResumePreview';
import { Resume, ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { getResumeKey } from '@/lib/crypto/key-manager';
import { useToast } from '@/components/ToastContainer';

export default function EditResumePage() {
  const router = useRouter();
  const params = useParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(null);
  const [encryptionKeyBase64, setEncryptionKeyBase64] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [dirty, setDirty] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const initialContentRef = useRef<string>('');
  const { fetchEncryptedResume, updateEncryptedResume, hasKey } = useEncryptedResumes();
  const fetchEncryptedResumeRef = useRef(fetchEncryptedResume);
  useEffect(() => { fetchEncryptedResumeRef.current = fetchEncryptedResume; }, [fetchEncryptedResume]);
  const { encryptionKey } = useEncryption();
  const { showToast } = useToast();
  const showToastRef = useRef(showToast);
  const routerRef = useRef(router);
  useEffect(() => { showToastRef.current = showToast; routerRef.current = router; }, [showToast, router]);

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

const fetchResume = useCallback(async () => {
    try {
      const data = await fetchEncryptedResumeRef.current(params.id as string);
      setResume(data);
      setTitle(data.title);
      setTheme((data.theme as ResumeTheme) || 'professional');
      setPreviewContent(data.content as ResumeContent);
      initialContentRef.current = JSON.stringify(data.content);

      // Get the encryption key for PDF generation
      if (data.is_encrypted) {
        let keyToExport: CryptoKey | null = null;

        if (data.is_shareable) {
          // For shareable resumes, get the per-resume key
          keyToExport = await getResumeKey(params.id as string);
        } else {
          // For non-shareable resumes, use the master key
          keyToExport = encryptionKey;
        }

        if (keyToExport) {
          const keyBase64 = await exportKeyToBase64(keyToExport);
          setEncryptionKeyBase64(keyBase64);
        }
      }
    } catch (error) {
      console.error('Error fetching resume:', error);
      showToastRef.current('Failed to load resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
      routerRef.current.push('/admin');
    } finally {
      setLoading(false);
    }
  }, [params.id, encryptionKey]);

  useEffect(() => {
    if (hasKey) {
      fetchResume();
    }
  }, [hasKey, fetchResume]);

  const handleContentChange = (content: ResumeContent) => {
    setPreviewContent(content);
    try {
      setDirty(JSON.stringify(content) !== initialContentRef.current);
    } catch {
      setDirty(true);
    }
  };

const handleSave = useCallback(async (content: ResumeContent) => {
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
      await updateEncryptedResume(params.id as string, title, content, { theme });
      showToast('Resume updated successfully!', 'success');
      setDirty(false);
      initialContentRef.current = JSON.stringify(content);
    } catch (error) {
      console.error('Error updating resume:', error);
      showToast('Failed to update resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  }, [title, hasKey, params.id, updateEncryptedResume, showToast, theme]);

const saveCurrent = useCallback(async () => {
    if (!previewContent) return;
    await handleSave(previewContent);
  }, [previewContent, handleSave]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveCurrent();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [saveCurrent]);

  const handleCancel = () => {
    if (dirty && !confirm('Discard unsaved changes?')) return;
    router.push('/admin');
  };

  const handleDownload = useCallback(async () => {
    if (!resume?.private_token) return;
    setDownloading(true);
    try {
      const url = `/api/public/resume/${resume.private_token}/pdf${
        encryptionKeyBase64 ? `?key=${encodeURIComponent(encryptionKeyBase64)}` : ''
      }`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to generate PDF');
      const blob = await res.blob();
      const dlUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `${title || 'resume'}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(dlUrl);
    } catch (e) {
      console.error('Error downloading PDF:', e);
      showToastRef.current('Failed to download PDF', 'error');
    } finally {
      setDownloading(false);
    }
  }, [resume?.private_token, encryptionKeyBase64, title]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (!resume) {
    return null;
  }

  const themes: { value: ResumeTheme; label: string }[] = [
    { value: 'professional', label: 'Professional' },
    { value: 'modern', label: 'Modern' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'creative', label: 'Creative' },
    { value: 'executive', label: 'Executive' },
    { value: 'technical', label: 'Technical' },
    { value: 'compact', label: 'Compact' },
    { value: 'cyberpunk', label: 'Cyberpunk' },
    { value: 'anime', label: 'Anime' },
    { value: 'retro', label: 'Retro' },
    { value: 'neon', label: 'Neon' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'academic', label: 'Academic' },
    { value: 'startup', label: 'Startup' },
    { value: 'classicats', label: "ClassicATS's Resume" },
    { value: 'sidebarpro', label: 'SidebarPro Resume' },
    { value: 'amazonlp', label: 'Leadership Focused' },
    { value: 'googleswe', label: 'FAANG SWE' },
    { value: 'atsoptimized', label: 'ATS Optimized' },
    { value: 'hybridats', label: 'Hybrid ATS' },
    { value: 'metrics', label: 'Metrics Focused' },
    { value: 'simpleats', label: 'Simple ATS' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 md:px-6 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleCancel}
              className="shrink-0 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
              aria-label="Go back"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </button>
            <input
              type="text"
              placeholder="Resume Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-48 md:w-80 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              required
            />
            <div className="hidden md:flex items-center gap-2">
              <span className="text-xs text-gray-600 dark:text-gray-400">Theme</span>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as ResumeTheme)}
                className="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              >
                {themes.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              {dirty && (
                <span className="text-xs text-amber-600 dark:text-amber-400">Unsaved changes</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="md:hidden flex rounded border border-gray-300 dark:border-gray-600 overflow-hidden">
              <button
                onClick={() => setActiveTab('editor')}
                className={`px-3 py-1 text-sm ${activeTab === 'editor' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
              >
                Editor
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 text-sm ${activeTab === 'preview' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
              >
                Preview
              </button>
            </div>
            <button
              onClick={handleCancel}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            {resume?.private_token && (
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-60 flex items-center gap-2"
              >
                {downloading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    PDF...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    PDF
                  </>
                )}
              </button>
            )}
            <button
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Split-screen layout */}
      <div className="flex-1 md:grid md:grid-cols-12 md:gap-6 overflow-hidden">
        {/* LEFT: Editor Form */}
        <div className={`w-full md:col-span-5 overflow-y-auto p-4 md:p-6 ${activeTab === 'preview' ? 'hidden md:block' : 'block'}`}>
          <ResumeEditor
            initialContent={resume.content as ResumeContent}
            onSave={handleSave}
            onCancel={handleCancel}
            onChange={handleContentChange}
            hideActions
          />
        </div>

        {/* RIGHT: Live Preview */}
        <div className={`hidden md:block md:col-span-7 border-l border-gray-200 dark:border-gray-700 overflow-hidden ${activeTab === 'preview' ? 'block' : ''}`}>
          {previewContent && (
            <LiveResumePreview
              content={previewContent}
              theme={theme}
              resumeToken={resume?.private_token}
              encryptionKey={encryptionKeyBase64}
              resumeTitle={title}
            />
          )}
        </div>
      </div>
    </div>
  );
}
