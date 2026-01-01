'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import ResumeWizard from '@/features/resume/components/wizard/ResumeWizard';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { demoResumeContent } from '@/features/resume/data/demo-personas';
import { Feature, isFeatureEnabled, getFeatureStatusMessage } from '@/lib/config/features';
import { Button } from '@/components/ui';
import { Input } from '@/components/ui';
import { AlertCircle } from 'lucide-react';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ui/notifications/ToastContainer';

export default function AutofillTestPage() {
  const router = useRouter();
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();
  const [title, setTitle] = useState('Test Resume - Autofilled');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('blue');
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(null);
  const [isAutofilled, setIsAutofilled] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewWindow, setPreviewWindow] = useState<Window | null>(null);

  // Feature gate
  useEffect(() => {
    if (!isFeatureEnabled(Feature.AUTO_FILL)) {
      router.push('/dashboard');
    }
  }, [router]);

  // Update preview window when content, theme or colorScheme changes
  useEffect(() => {
    if (previewWindow && !previewWindow.closed && previewContent) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content: previewContent, theme, colorScheme }
      }, '*');
    }
  }, [previewContent, theme, colorScheme, previewWindow]);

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

  const handleContentChange = useCallback((content: ResumeContent) => {
    setPreviewContent(content);
  }, []);

  // Show disabled state if feature not enabled
  if (!isFeatureEnabled(Feature.AUTO_FILL)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-warning/5 dark:bg-warning-hover/20 border border-warning/20 dark:border-warning-hover rounded-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-warning-hover dark:text-warning mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Autofill Test Unavailable
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {getFeatureStatusMessage(Feature.AUTO_FILL)}
          </p>
        </div>
      </div>
    );
  }

  const handleAutofill = () => {
    setPreviewContent(demoResumeContent);
    setIsAutofilled(true);
  };

  const handleClear = () => {
    setPreviewContent(null);
    setIsAutofilled(false);
  };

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

  const handleCreate = async () => {
    if (!title.trim()) {
      showToast('Please enter a resume title', 'error');
      return;
    }

    if (!previewContent) {
      showToast('Please add some content first', 'error');
      return;
    }

    if (!hasKey) {
      showToast('Encryption key not found. Please refresh the page.', 'error');
      return;
    }

    setSaving(true);
    try {
      await createEncryptedResume(title, previewContent, theme, false, colorScheme);
      showToast('Test resume created successfully!', 'success');
      router.push('/dashboard');
    } catch (error) {
      console.error('Error creating resume:', error);
      showToast('Failed to create resume: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-brand-accent/5 to-brand-quaternary/5 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -mx-4 sm:-mx-6 lg:-mx-8 -my-10">
      {/* Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <div className="relative flex-1 max-w-2xl">
              <Input
                type="text"
                placeholder="Test Resume Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
                icon={
                  <svg className="w-5 h-5 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                }
                className="text-lg font-normal"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Autofill Button */}
            {!isAutofilled && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleAutofill}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
              >
                Autofill Demo Data
              </Button>
            )}
            
            {isAutofilled && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                }
              >
                Clear
              </Button>
            )}
            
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
            
            {/* Create Button */}
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCreate}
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
      </div>

      {/* Status Banner */}
      {isAutofilled && (
        <div className="mx-4 md:mx-6 mt-8 p-5 bg-gradient-to-br from-brand-accent/5 via-brand-quaternary/5 to-brand-primary/5 dark:from-brand-accent-hover/30 dark:via-brand-quaternary-hover/30 dark:to-brand-primary-hover/30 border-2 border-brand-accent/20 dark:border-brand-accent-hover rounded-2xl shadow-lg backdrop-blur-sm animate-slide-in">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-brand-quaternary-hover flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-brand-accent-hover dark:text-brand-accent-light text-lg">Demo data loaded!</h3>
              <p className="text-sm text-brand-accent-hover dark:text-brand-accent-light mt-1 font-normal">
                Form populated with sample resume content. Edit any field to test functionality.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Wizard */}
      <div className="flex-1 overflow-hidden pt-6 pb-6">
        <div className="h-full px-4 sm:px-6 lg:px-8">
          <div className="h-full flex flex-col">
            <div className="flex-1 min-h-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
              <ResumeWizard
                initialContent={previewContent ?? undefined}
                initialTheme={theme}
                initialColorScheme={colorScheme}
                onChange={handleContentChange}
                onThemeChange={setTheme}
                onColorSchemeChange={setColorScheme}
                onComplete={(content, theme, colorScheme, animationEnabled) => {
                  console.log('Wizard complete - form submitted:', { content, theme, colorScheme, animationEnabled });
                  alert('Test complete! Check console for form data.');
                }}
                layout="vertical"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
