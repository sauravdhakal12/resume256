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
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Premium Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 px-4 md:px-6 py-4 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <button
              type="button"
              onClick={handleCancel}
              className="group shrink-0 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors duration-200"
              aria-label="Go back"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </button>
            <input
              type="text"
              placeholder="Resume Title (e.g., Software Engineer - Tech Company)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-48 md:w-96 border-2 border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2.5 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 font-medium"
              required
            />
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Template</span>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as ResumeTheme)}
                className="border-2 border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 font-medium cursor-pointer"
              >
                {themes.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Premium Mobile Tab Switcher */}
            <div className="md:hidden flex rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700 p-1 border border-gray-200 dark:border-gray-600">
              <button
                onClick={() => setActiveTab('editor')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                  activeTab === 'editor'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-600'
                }`}
              >
                Editor
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                  activeTab === 'preview'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-600'
                }`}
              >
                Preview
              </button>
            </div>
            {/* Premium Create Button */}
            <button
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 overflow-hidden hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              {saving ? (
                <>
                  <Loading size="xs" color="text-white" />
                  <span className="relative z-10">Creating...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="relative z-10">Create</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile theme selector */}
        <div className="lg:hidden mt-3 flex items-center gap-3">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Template</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ResumeTheme)}
            className="flex-1 border-2 border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-gray-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
          >
            {themes.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Premium Import Notice */}
      {showImportNotice && (
        <div className="mx-4 md:mx-6 mt-4 p-5 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 dark:from-emerald-900/30 dark:via-green-900/30 dark:to-teal-900/30 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl shadow-lg backdrop-blur-sm animate-slide-in">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-300 text-lg">Resume imported successfully!</h3>
              <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                Review the imported data below and make any necessary edits before saving.
              </p>
            </div>
            <button
              onClick={() => setShowImportNotice(false)}
              className="shrink-0 w-8 h-8 rounded-full hover:bg-emerald-200 dark:hover:bg-emerald-800 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-all duration-200 flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Premium Split-screen layout */}
      <div className="flex-1 md:grid md:grid-cols-12 md:gap-6 overflow-hidden">
        {/* LEFT: Editor Form */}
        <div className={`w-full md:col-span-5 overflow-y-auto p-4 md:p-6 ${activeTab === 'preview' ? 'hidden md:block' : 'block'}`}>
          {/* Premium Template Info */}
          {(() => {
            const metadata = getTemplateMetadata(theme);
            return metadata ? (
              <div className="mb-6 p-5 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border-2 border-blue-200/50 dark:border-blue-700/50 rounded-2xl shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse"></div>
                  <div className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                    {metadata.label}
                  </div>
                </div>
                <div className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                  <span className="text-gray-600 dark:text-gray-400">Perfect for:</span> {metadata.industries.slice(0, 3).join(', ')}
                  {metadata.industries.length > 3 && ` +${metadata.industries.length - 3} more`}
                </div>
              </div>
            ) : null;
          })()}

          {/* Premium Color Scheme Picker */}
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

