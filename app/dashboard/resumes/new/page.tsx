'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import LiveResumePreview from '@/components/LiveResumePreview';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import Loading from '@/components/Loading';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ToastContainer';
import { demoResumeContent } from '@/lib/demo-resumes';
import { getTemplateMetadata, TEMPLATE_METADATA } from '@/lib/template-metadata';
import { useDashboardState } from '@/lib/contexts/dashboard-state-context';

export default function NewResumePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();
  const { state, updateCreateNewView, resetCreateNewView } = useDashboardState();

  // Use a ref to track if we've initialized from context
  // This ensures we only restore state once when the component first mounts
  const initializedFromContext = useRef(false);

  // Determine initial content: use context if available and has actual data
  // This function checks if we have saved content in context (not demo data)
  const getInitialContent = () => {
    if (state.createNewView.previewContent &&
        state.createNewView.previewContent !== demoResumeContent) {
      return state.createNewView.previewContent;
    }
    return null;
  };

  // Use state from context
  const [title, setTitle] = useState(state.createNewView.title);
  const [theme, setTheme] = useState<ResumeTheme>(state.createNewView.theme);
  const [colorScheme, setColorScheme] = useState<string>(state.createNewView.colorScheme);
  const [saving, setSaving] = useState(false);
  const [importedContent, setImportedContent] = useState<ResumeContent | null>(state.createNewView.importedContent);
  const [showImportNotice, setShowImportNotice] = useState(state.createNewView.showImportNotice);
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(
    state.createNewView.previewContent || demoResumeContent
  );
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>(state.createNewView.activeTab);
  const [editorKey, setEditorKey] = useState(0);

  // Restore state from context when component mounts
  useEffect(() => {
    if (!initializedFromContext.current) {
      setTitle(state.createNewView.title);
      setTheme(state.createNewView.theme);
      setColorScheme(state.createNewView.colorScheme);
      setImportedContent(state.createNewView.importedContent);
      setShowImportNotice(state.createNewView.showImportNotice);
      setPreviewContent(state.createNewView.previewContent || demoResumeContent);
      setActiveTab(state.createNewView.activeTab);

      // Force ResumeEditor to remount with restored content
      if (state.createNewView.previewContent) {
        setEditorKey(prev => prev + 1);
      }

      initializedFromContext.current = true;
    }
  }, []); // Only run on mount

  // Sync local state to context whenever it changes
  useEffect(() => {
    updateCreateNewView({
      title,
      theme,
      colorScheme,
      previewContent,
      importedContent,
      showImportNotice,
      activeTab,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, theme, colorScheme, previewContent, importedContent, showImportNotice, activeTab]);

  useEffect(() => {
    // Check if we're coming from import
    const isImported = searchParams.get('imported') === 'true';
    if (isImported) {
      const storedContent = sessionStorage.getItem('importedResumeContent');
      if (storedContent) {
        try {
          const content = JSON.parse(storedContent);
          setImportedContent(content);
          setPreviewContent(content);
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

  const handleContentChange = (content: ResumeContent) => {
    setPreviewContent(content);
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
      await createEncryptedResume(title, content, theme, false, colorScheme);
      showToast('Resume created successfully!', 'success');
      // Reset the form state in context after successful save
      resetCreateNewView();
      router.push('/dashboard');
    } catch (error) {
      console.error('Error creating resume:', error);
      showToast('Failed to create resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveCurrent = () => {
    if (previewContent) {
      handleSave(previewContent);
    }
  };

  const handleCancel = () => {
    // Don't reset state on cancel - preserve it for when user comes back
    router.push('/dashboard');
  };

  const themes = TEMPLATE_METADATA;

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
              placeholder="Resume Title (e.g., Software Engineer - Tech Company)"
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
                  <Loading size="xs" color="text-white" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Create
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile theme selector */}
        <div className="md:hidden mt-3 flex items-center gap-2">
          <span className="text-xs text-gray-600 dark:text-gray-400">Theme</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ResumeTheme)}
            className="flex-1 border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm"
          >
            {themes.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Import Notice */}
      {showImportNotice && (
        <div className="mx-4 md:mx-6 mt-4 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 shrink-0"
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
              className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 shrink-0"
            >
              ✕
            </button>
          </div>
        </div>
      )}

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
            key={editorKey}
            onSave={handleSave}
            onCancel={handleCancel}
            initialContent={getInitialContent() || importedContent || undefined}
            onChange={handleContentChange}
            hideActions
          />
        </div>

        {/* RIGHT: Live Preview */}
        <div className={`hidden md:block md:col-span-7 border-l border-gray-200 dark:border-gray-700 overflow-hidden ${activeTab === 'preview' ? 'block' : ''}`}>
          {previewContent ? (
            <LiveResumePreview
              content={previewContent}
              theme={theme}
              colorScheme={colorScheme}
              resumeTitle={title}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400 p-8 text-center">
              <div>
                <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-lg font-medium mb-2">Start creating your resume</p>
                <p className="text-sm">Fill in your information on the left to see a live preview</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

