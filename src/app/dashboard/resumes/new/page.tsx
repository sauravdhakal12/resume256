'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ResumeWizard from '@/components/wizard/ResumeWizard';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import TemplateSelector from '@/components/TemplateSelector';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ToastContainer';
import { demoResumeContent } from '@/lib/demo-resumes';
import { getTemplateMetadata, TEMPLATE_METADATA } from '@/lib/template-metadata';
import { useDashboardState } from '@/lib/contexts/dashboard-state-context';
import { Button, Input } from '@/components/ui';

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
  const [editorKey, setEditorKey] = useState(0);
  const [previewWindow, setPreviewWindow] = useState<Window | null>(null);

  // Restore state from context when component mounts
  useEffect(() => {
    if (!initializedFromContext.current) {
      setTitle(state.createNewView.title);
      setTheme(state.createNewView.theme);
      setColorScheme(state.createNewView.colorScheme);
      setImportedContent(state.createNewView.importedContent);
      setShowImportNotice(state.createNewView.showImportNotice);
      setPreviewContent(state.createNewView.previewContent || demoResumeContent);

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
      activeTab: 'editor', // No longer needed but keep for compatibility
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, theme, colorScheme, previewContent, importedContent, showImportNotice]);

  // Update preview window when theme or colorScheme changes
  useEffect(() => {
    if (previewWindow && !previewWindow.closed && previewContent) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content: previewContent, theme, colorScheme }
      }, '*');
    }
  }, [theme, colorScheme, previewWindow, previewContent]);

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

    // Update preview window if it's open
    if (previewWindow && !previewWindow.closed) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content, theme, colorScheme }
      }, '*');
    }
  };

  // Listen for PREVIEW_READY message from popup
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin
      if (event.origin !== window.location.origin) {
        return;
      }

      if (event.data.type === 'PREVIEW_READY' && previewWindow && !previewWindow.closed && previewContent) {
        // Send initial content when preview is ready
        previewWindow.postMessage({
          type: 'SET_RESUME',
          payload: { content: previewContent, theme, colorScheme }
        }, '*');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [previewWindow, previewContent, theme, colorScheme]);

  const handleOpenPreview = () => {
    if (!previewContent) {
      showToast('Please add some content first', 'info');
      return;
    }

    // Open preview in new tab
    const newWindow = window.open('/preview-render', '_blank');

    if (newWindow) {
      setPreviewWindow(newWindow);
    } else {
      showToast('Please allow pop-ups to preview your resume', 'error');
    }
  };

  const handleWizardComplete = async (content: ResumeContent) => {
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
      // Reset the form state in context after successful save
      resetCreateNewView();
      showToast('Resume created successfully!', 'success');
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
      handleWizardComplete(previewContent);
    }
  };

  const handleCancel = () => {
    // Don't reset state on cancel - preserve it for when user comes back
    router.push('/dashboard');
  };

  const themes = TEMPLATE_METADATA;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -mx-4 sm:-mx-6 lg:-mx-8 -my-10">
      {/* Premium Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20 dark:shadow-gray-900/40">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            {/* Premium Title Input with Icon */}
            <div className="relative flex-1 max-w-2xl">
              <Input
                type="text"
                placeholder="Resume Title (e.g., Software Engineer - Tech Company)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                fullWidth
                icon={
                  <svg className="w-5 h-5 text-purple-500 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
                iconAfter={
                  title ? (
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
                  ) : undefined
                }
                className="text-lg font-medium"
              />
            </div>

            {/* Premium Template Selector - Desktop */}
            <div className="hidden lg:block">
              <TemplateSelector
                selectedTheme={theme}
                onThemeChange={setTheme}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Preview Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleOpenPreview}
              disabled={!previewContent}
              className="hover:scale-105"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
            >
              Preview
            </Button>

            {/* Premium Create Button */}
            <Button
              variant="secondary"
              size="sm"
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              loading={saving}
              className="hover:scale-105"
              icon={
                !saving && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                )
              }
            >
              {saving ? 'Creating...' : 'Create'}
            </Button>
          </div>
        </div>

        {/* Mobile Template Selector */}
        <div className="lg:hidden mt-4">
          <TemplateSelector
            selectedTheme={theme}
            onThemeChange={setTheme}
          />
        </div>
      </div>

      {/* Premium Import Notice */}
      {showImportNotice && (
        <div className="mx-4 md:mx-6 mt-8 p-5 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 dark:from-emerald-900/30 dark:via-green-900/30 dark:to-teal-900/30 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl shadow-lg backdrop-blur-sm animate-slide-in">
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

      {/* Full-width wizard layout */}
      <div className="flex-1 overflow-y-auto pt-6 pb-6">
        <div className="flex flex-col items-center px-4 sm:px-6 lg:px-8 min-h-full">
          {/* Centered container with max-width */}
          <div className="w-full max-w-4xl flex flex-col flex-1">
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

            {/* Wizard - natural height, no overflow constraints */}
            <div className="flex-1 min-h-0">
              <ResumeWizard
                key={editorKey}
                initialContent={getInitialContent() || importedContent || undefined}
                onChange={handleContentChange}
                onComplete={handleWizardComplete}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

