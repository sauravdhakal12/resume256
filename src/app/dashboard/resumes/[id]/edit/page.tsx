'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import ResumeEditor from '@/components/ResumeEditor';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import TemplateSelector from '@/components/TemplateSelector';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useToast } from '@/components/ToastContainer';
import { getTemplateMetadata, TEMPLATE_METADATA } from '@/lib/template-metadata';
import { useResumeEditor } from '@/lib/hooks/dashboard/use-resume-editor';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { useDirtyTracking } from '@/lib/hooks/common/use-dirty-tracking';
import { Button, Input } from '@/components/ui';

export default function EditResumePage() {
  const params = useParams();
  const { fetchEncryptedResume, updateEncryptedResume, hasKey } = useEncryptedResumes();
  const { encryptionKey, userPassword, userId } = useEncryption();
  const { showToast } = useToast();

  // Preview window state
  const [previewWindow, setPreviewWindow] = useState<Window | null>(null);

  // Resume editor logic
  const {
    resume,
    title,
    setTitle,
    theme,
    setTheme,
    colorScheme,
    setColorScheme,
    loading,
    saving,
    previewContent,
    encryptionKeyBase64,
    activeTab,
    setActiveTab,
    dirty,
    handleContentChange: originalHandleContentChange,
    handleSave,
    saveCurrent,
    handleCancel,
  } = useResumeEditor({
    resumeId: params.id as string,
    fetchEncryptedResume,
    updateEncryptedResume,
    hasKey,
    encryptionKey,
    userPassword,
    userId,
    showToast,
  });

  // Wrap handleContentChange to update preview window
  const handleContentChange = (content: ResumeContent) => {
    originalHandleContentChange(content);

    // Update preview window if it's open
    if (previewWindow && !previewWindow.closed) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content, theme, colorScheme }
      }, '*');
    }
  };

  // Dirty tracking with beforeunload warning
  useDirtyTracking({ isDirty: dirty });

  // PDF download
  const { downloading, downloadPdf } = usePdfDownload({
    resumeToken: resume?.private_token || '',
    resumeTitle: title,
    encryptionKey: encryptionKeyBase64,
    onError: (message) => showToast(message, 'error'),
  });

  // Update preview window when theme or colorScheme changes
  useEffect(() => {
    if (previewWindow && !previewWindow.closed && previewContent) {
      previewWindow.postMessage({
        type: 'SET_RESUME',
        payload: { content: previewContent, theme, colorScheme }
      }, '*');
    }
  }, [theme, colorScheme, previewWindow, previewContent]);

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
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -mx-4 sm:-mx-6 lg:-mx-8 -my-10">
      {/* Premium Floating Download Button */}
      {resume?.private_token && (
        <div className="fixed top-20 right-6 z-50">
          <Button
            variant="primary"
            size="lg"
            onClick={downloadPdf}
            disabled={downloading}
            loading={downloading}
            title={downloading ? "Generating PDF..." : "Download PDF"}
            icon={
              !downloading && (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              )
            }
          >
            {/* Icon-only button - no text */}
          </Button>
        </div>
      )}

      {/* Premium Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20 dark:shadow-gray-900/40">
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
            </button>

            {/* Premium Title Input with Icon */}
            <div className="relative flex-1 max-w-xl">
              <Input
                type="text"
                placeholder="Resume Title"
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
            <div className="hidden lg:flex items-center gap-3">
              <TemplateSelector
                selectedTheme={theme}
                onThemeChange={setTheme}
              />
              {dirty && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-full border border-amber-200 dark:border-amber-800 animate-pulse">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Unsaved
                </span>
              )}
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

            {/* Premium Save Button */}
            <Button
              variant="primary"
              size="sm"
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              loading={saving}
              className="hover:scale-105"
              icon={
                !saving && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )
              }
            >
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      {/* Full-width editor layout */}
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

            {/* Editor - natural height */}
            <div className="flex-1 min-h-0">
              <ResumeEditor
                initialContent={resume.content as unknown as ResumeContent}
                onSave={handleSave}
                onCancel={handleCancel}
                onChange={handleContentChange}
                hideActions
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
