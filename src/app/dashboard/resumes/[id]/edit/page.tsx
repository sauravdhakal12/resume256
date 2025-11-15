'use client';

import { useParams } from 'next/navigation';
import ResumeEditor from '@/components/ResumeEditor';
import LiveResumePreview from '@/components/LiveResumePreview';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import TemplateSelector from '@/components/TemplateSelector';
import Loading from '@/components/Loading';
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
    handleContentChange,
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

  // Dirty tracking with beforeunload warning
  useDirtyTracking({ isDirty: dirty });

  // PDF download
  const { downloading, downloadPdf } = usePdfDownload({
    resumeToken: resume?.private_token || '',
    resumeTitle: title,
    encryptionKey: encryptionKeyBase64,
    onError: (message) => showToast(message, 'error'),
  });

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
            {/* Premium Mobile Tab Switcher */}
            <div className="md:hidden flex rounded-2xl overflow-hidden bg-white/70 dark:bg-gray-700/70 backdrop-blur-sm p-1.5 border border-gray-200/60 dark:border-gray-600/60 shadow-sm">
              <button
                onClick={() => setActiveTab('editor')}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  activeTab === 'editor'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-gray-600/80'
                }`}
              >
                Editor
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  activeTab === 'preview'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-gray-600/80'
                }`}
              >
                Preview
              </button>
            </div>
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

      {/* Premium Split-screen layout */}
      <div className="flex-1 md:grid md:grid-cols-12 md:gap-6 overflow-hidden pt-6">
        {/* LEFT: Editor Form */}
        <div className={`w-full md:col-span-5 overflow-y-auto pl-4 sm:pl-6 lg:pl-8 pr-4 md:pr-6 py-4 md:py-6 ${activeTab === 'preview' ? 'hidden md:block' : 'block'}`}>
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
