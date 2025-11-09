'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import LiveResumePreview from '@/components/LiveResumePreview';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import { Resume, ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { useToast } from '@/components/ToastContainer';
import { getTemplateMetadata, TEMPLATE_METADATA } from '@/lib/template-metadata';

export default function EditResumePage() {
  const router = useRouter();
  const params = useParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('amber');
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
  const { encryptionKey, userPassword, userId } = useEncryption();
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

      // Validate that content is a proper ResumeContent object
      // If decryption failed, data.content will be a string like '[Decryption Failed]'
      if (typeof data.content === 'string') {
        throw new Error('Failed to decrypt resume content');
      }

      setResume(data as Resume);
      setTitle(data.title);
      setTheme((data.theme as ResumeTheme) || 'professional');
      setColorScheme((data as Resume).color_scheme || 'amber');
      setPreviewContent(data.content as ResumeContent);
      initialContentRef.current = JSON.stringify(data.content);

      // Get the encryption key for PDF generation
      let keyToExport: CryptoKey | null = null;

      if (data.is_shareable && userPassword && userId) {
        // For shareable resumes, get the per-resume key
        keyToExport = await getResumeKeySecurely(params.id as string, userPassword, userId);
      } else {
        // For non-shareable resumes, use the master key
        keyToExport = encryptionKey;
      }

      if (keyToExport) {
        const keyBase64 = await exportKeyToBase64(keyToExport);
        setEncryptionKeyBase64(keyBase64);
      }
    } catch (error) {
      console.error('Error fetching resume:', error);
      showToastRef.current('Failed to load resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
      routerRef.current.push('/dashboard');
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
      await updateEncryptedResume(params.id as string, title, content, { theme, colorScheme });
      showToast('Resume updated successfully!', 'success');
      setDirty(false);
      initialContentRef.current = JSON.stringify(content);
    } catch (error) {
      console.error('Error updating resume:', error);
      showToast('Failed to update resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  }, [title, hasKey, params.id, updateEncryptedResume, showToast, theme, colorScheme]);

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
    router.push('/dashboard');
  };

  const handleDownload = useCallback(async () => {
    if (!resume?.private_token || downloading) return;

    setDownloading(true);
    try {
      const url = `/api/public/resume/${resume.private_token}/pdf${
        encryptionKeyBase64 ? `?key=${encodeURIComponent(encryptionKeyBase64)}` : ''
      }`;

      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;

      // Sanitize filename for Chrome compatibility
      const sanitizeFilename = (name: string) => {
        return name
          .replace(/[<>:"/\\|?*\x00-\x1f]/g, '') // Remove invalid characters
          .replace(/\s+/g, '_') // Replace spaces with underscores
          .substring(0, 200); // Limit length
      };

      const filename = sanitizeFilename(title || 'resume');
      link.download = `${filename}.pdf`;

      // Chrome requires the link to be in the document
      link.style.display = 'none';
      document.body.appendChild(link);

      // Trigger download
      link.click();

      // Clean up and reset loading state after a delay
      setTimeout(() => {
        document.body.removeChild(link);
        setDownloading(false);
      }, 2000); // Keep loading state for 2 seconds to show feedback
    } catch (e) {
      console.error('Error downloading PDF:', e);
      showToastRef.current('Failed to download PDF', 'error');
      setDownloading(false);
    }
  }, [resume?.private_token, encryptionKeyBase64, title, downloading]);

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

  const themes = TEMPLATE_METADATA;

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Floating Download Button */}
      {resume?.private_token && (
        <div className="fixed top-20 right-6 z-50">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="group relative bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label={downloading ? "Generating PDF..." : "Download PDF"}
          >
            {downloading ? (
              <svg
                className="w-5 h-5 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            )}
            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {downloading ? "Generating PDF..." : "Download PDF"}
            </span>
          </button>
        </div>
      )}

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
          {/* Template Info */}
          {(() => {
            const metadata = getTemplateMetadata(theme);
            return metadata ? (
              <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="text-xs font-semibold text-blue-900 dark:text-blue-100 mb-1">
                  {metadata.label}
                </div>
                <div className="text-[11px] text-blue-700 dark:text-blue-300 mb-2">
                  Best for: {metadata.industries.slice(0, 3).join(', ')}
                  {metadata.industries.length > 3 && ` +${metadata.industries.length - 3} more`}
                </div>
              </div>
            ) : null;
          })()}

          {/* Color Scheme Picker */}
          <div className="mb-6">
            <ColorSchemePicker
              templateTheme={theme}
              selectedScheme={colorScheme}
              onSchemeChange={setColorScheme}
            />
          </div>

          <ResumeEditor
            initialContent={resume.content as unknown as ResumeContent}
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
              colorScheme={colorScheme}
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
