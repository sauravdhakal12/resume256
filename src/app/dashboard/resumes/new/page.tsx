'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ResumeWizard from '@/features/resume/components/wizard/ResumeWizard';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ui/notifications/ToastContainer';
import { useDashboardState } from '@/features/dashboard/context/dashboard-state-context';
import { Button, Input } from '@/components/ui';

export default function NewResumePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();
  const { state, updateCreateNewView, resetCreateNewView } = useDashboardState();

  // Initialize state from context (this runs on every mount/remount)
  const [title, setTitle] = useState(() => state.createNewView.title);
  const [theme, setTheme] = useState<ResumeTheme>(() => state.createNewView.theme);
  const [colorScheme, setColorScheme] = useState<string>(() => state.createNewView.colorScheme);
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(() => state.createNewView.animationEnabled);
  const [saving, setSaving] = useState(false);
  const [importedContent, setImportedContent] = useState<ResumeContent | null>(() => state.createNewView.importedContent);
  const [showImportNotice, setShowImportNotice] = useState(() => state.createNewView.showImportNotice);
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(
    () => state.createNewView.previewContent
  );
  // Use a key that changes when content is reset to force wizard remount
  const [editorKey, _setEditorKey] = useState(() => Date.now());
  const [previewWindow, setPreviewWindow] = useState<Window | null>(null);
  const [_currentWizardStep, setCurrentWizardStep] = useState(0);

  // Sync local state to context whenever it changes
  useEffect(() => {
    updateCreateNewView({
      title,
      theme,
      colorScheme,
      animationEnabled,
      previewContent,
      importedContent,
      showImportNotice,
      activeTab: 'editor', // No longer needed but keep for compatibility
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, theme, colorScheme, animationEnabled, previewContent, importedContent, showImportNotice]);

  // Update preview window when theme or colorScheme changes
  useEffect(() => {
    if (previewWindow && !previewWindow.closed && previewContent) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content: previewContent, theme, colorScheme, animationEnabled }
      }, '*');
    }
  }, [theme, colorScheme, animationEnabled, previewWindow, previewContent]);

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
        payload: { content, theme, colorScheme, animationEnabled }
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
          payload: { content: previewContent, theme, colorScheme, animationEnabled }
        }, '*');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [previewWindow, previewContent, theme, colorScheme, animationEnabled]);

  const _handleOpenPreview = () => {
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

  const handleWizardComplete = async (content: ResumeContent, finalTheme: ResumeTheme, finalColorScheme: string, finalAnimationEnabled: boolean) => {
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
      await createEncryptedResume(title, content, finalTheme, false, finalColorScheme, finalAnimationEnabled);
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
      handleWizardComplete(previewContent, theme, colorScheme, animationEnabled);
    }
  };

  const handleCancel = () => {
    // Don't reset state on cancel - preserve it for when user comes back
    router.push('/dashboard');
  };

  return (
    <div className="h-screen flex bg-gradient-to-br from-gray-50 via-brand-primary/5 to-brand-accent/5 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Premium Header */}
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20 dark:shadow-gray-900/40">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            {/* Back Button */}
            <button
              type="button"
              onClick={handleCancel}
              className="group shrink-0 inline-flex items-center gap-2 text-sm font-normal text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors duration-200"
              aria-label="Go back"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>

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
                  <svg className="w-5 h-5 text-brand-accent dark:text-brand-accent-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
                className="text-lg font-normal"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Premium Create Button */}
            <Button
              variant="primary"
              size="md"
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              loading={saving}
              className="!bg-gradient-to-r from-brand-primary to-brand-accent hover:shadow-lg hover:scale-105"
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
      </div>

      {/* Premium Import Notice */}
      {showImportNotice && (
        <div className="mx-4 md:mx-6 mt-8 p-5 bg-gradient-to-br from-success/5 via-success/5 to-brand-tertiary/5 dark:from-success-hover/30 dark:via-success-hover/30 dark:to-brand-tertiary-hover/30 border-2 border-success/20 dark:border-success-hover rounded-2xl shadow-lg backdrop-blur-sm animate-slide-in">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-success to-brand-tertiary-hover flex items-center justify-center shadow-lg">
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
              <h3 className="font-bold text-success-hover dark:text-success/30 text-lg">Resume imported successfully!</h3>
              <p className="text-sm text-success-hover dark:text-success mt-1 font-normal">
                Review the imported data below and make any necessary edits before saving.
              </p>
            </div>
            <button
              onClick={() => setShowImportNotice(false)}
              className="shrink-0 w-8 h-8 rounded-full hover:bg-success/20 dark:hover:bg-success-hover text-success-hover dark:text-success hover:text-success-hover dark:hover:text-success/30 transition-all duration-200 flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

        {/* Wizard Content */}
        <div className="flex-1 overflow-hidden pt-6 pb-6">
          <div className="h-full px-4 sm:px-6 lg:px-8">
            {/* Full height container */}
            <div className="h-full flex flex-col">
              {/* Resume Wizard with Vertical Layout */}
              <div className="flex-1 min-h-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <ResumeWizard
                  key={editorKey}
                  initialContent={previewContent ?? undefined}
                  initialTheme={theme}
                  initialColorScheme={colorScheme}
                  initialAnimationEnabled={animationEnabled}
                  onChange={handleContentChange}
                  onThemeChange={setTheme}
                  onColorSchemeChange={setColorScheme}
                  onAnimationEnabledChange={setAnimationEnabled}
                  onStepChange={setCurrentWizardStep}
                  onComplete={handleWizardComplete}
                  layout="vertical"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

