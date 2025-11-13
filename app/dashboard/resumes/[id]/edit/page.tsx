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
          <button
            onClick={downloadPdf}
            disabled={downloading}
            className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-110 overflow-hidden"
            aria-label={downloading ? "Generating PDF..." : "Download PDF"}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            {downloading ? (
              <svg
                className="w-6 h-6 animate-spin relative z-10"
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
                className="w-6 h-6 relative z-10 group-hover:scale-110 transition-transform duration-300"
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
            {/* Premium Tooltip */}
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900/95 dark:bg-gray-800/95 backdrop-blur-sm text-white text-sm font-medium rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
              {downloading ? "Generating PDF..." : "Download PDF"}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-gray-900/95 dark:bg-gray-800/95 rotate-45 border-r border-t border-white/10"></div>
            </span>
          </button>
        </div>
      )}

      {/* Premium Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 pb-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20 dark:shadow-gray-900/40">
        <div className="flex items-center justify-between gap-4 pt-3">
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

            {/* Premium Title Input with Icon */}
            <div className="relative flex-1 max-w-xl">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-purple-500 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Resume Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200/60 dark:border-gray-600/60 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-300 dark:focus:border-purple-600 focus:shadow-xl focus:shadow-purple-500/10 transition-all duration-300 font-medium text-lg hover:border-gray-300 dark:hover:border-gray-500"
                required
              />
              {title && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
                </div>
              )}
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
            <button
              onClick={saveCurrent}
              disabled={saving || !previewContent}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 overflow-hidden hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              {saving ? (
                <>
                  <Loading size="xs" color="text-white" />
                  <span className="relative z-10">Saving...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="relative z-10">Save</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Premium Split-screen layout */}
      <div className="flex-1 md:grid md:grid-cols-12 md:gap-6 overflow-hidden pt-6">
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
