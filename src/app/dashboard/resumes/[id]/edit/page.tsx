'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect, useMemo } from 'react';
import ResumeEditor from '@/components/editor/ResumeEditor';
import ColorSchemePicker from '@/components/theming/ColorSchemePicker';
import TemplateSelector from '@/components/templates/components/TemplateSelector';
import SectionNavigation from '@/components/editor/SectionNavigation';
import { ResumeContent, ResumeTheme, Experience, Education, Project } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useToast } from '@/components/common/ToastContainer';
import { useResumeEditor } from '@/lib/hooks/dashboard/use-resume-editor';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { useDirtyTracking } from '@/lib/hooks/common/use-dirty-tracking';
import { useDashboardState } from '@/lib/contexts/dashboard-state-context';
import { Button, Input } from '@/components/ui';
import Loading from '@/components/common/Loading';
import { TEMPLATE_COLOR_CONFIGS } from '@/lib/resume-colors';
import { v4 as uuidv4 } from 'uuid';

export default function EditResumePage() {
  const params = useParams();
  const { fetchEncryptedResume, updateEncryptedResume, hasKey } = useEncryptedResumes();
  const { encryptionKey, userPassword, userId } = useEncryption();
  const { showToast } = useToast();
  const { state } = useDashboardState();

  // Get cached resume from dashboard context (SWR optimization)
  const cachedResume = useMemo(() => {
    return state.resumesView.resumes.find(r => r.id === params.id);
  }, [state.resumesView.resumes, params.id]);

  // Preview window state
  const [previewWindow, setPreviewWindow] = useState<Window | null>(null);

  // Section navigation sidebar state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Resume editor logic with SWR optimization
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
    cachedResume, // Pass cached resume for instant loading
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

  // Handle theme change and set default color scheme
  const handleThemeChange = (newTheme: ResumeTheme) => {
    setTheme(newTheme);

    // Set the default color scheme for the new template
    const templateConfig = TEMPLATE_COLOR_CONFIGS[newTheme];
    if (templateConfig.supportsCustomColors && templateConfig.defaultScheme) {
      setColorScheme(templateConfig.defaultScheme);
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

  // Handle reordering of items in the sidebar
  const handleReorder = (sectionType: 'experience' | 'education' | 'projects', reorderedIds: string[]) => {
    if (!previewContent) return;

    const items = previewContent[sectionType];
    const reordered = reorderedIds.map(id => items.find(item => item.id === id)).filter(Boolean);

    const newContent = {
      ...previewContent,
      [sectionType]: reordered,
    };

    handleContentChange(newContent as ResumeContent);
  };

  // Handle adding new items from the sidebar
  const handleAddItem = (sectionType: 'experience' | 'education' | 'projects') => {
    if (!previewContent) return;

    let newItem: Experience | Education | Project;
    let sectionId: string;

    if (sectionType === 'experience') {
      const newExp: Experience = {
        id: uuidv4(),
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: [''],
        technologies: [],
      };
      newItem = newExp;
      sectionId = `experience-${newExp.id}`;
    } else if (sectionType === 'education') {
      const newEdu: Education = {
        id: uuidv4(),
        institution: '',
        degree: '',
        field: '',
        location: '',
        startDate: '',
        endDate: '',
        gpa: '',
        achievements: [],
      };
      newItem = newEdu;
      sectionId = `education-${newEdu.id}`;
    } else {
      const newProj: Project = {
        id: uuidv4(),
        name: '',
        description: '',
        technologies: [],
        link: '',
        github: '',
        highlights: [],
      };
      newItem = newProj;
      // Note: ResumeEditor uses "project" (singular) not "projects" for the ID
      sectionId = `project-${newProj.id}`;
    }

    const newContent = {
      ...previewContent,
      [sectionType]: [...previewContent[sectionType], newItem],
    };

    handleContentChange(newContent as ResumeContent);

    // Scroll to the new item after a short delay to allow DOM update
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  if (!resume) {
    return null;
  }

  return (
    <div className="h-screen flex bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Desktop Section Navigation Sidebar */}
      <SectionNavigation
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        content={previewContent || undefined}
        onReorder={handleReorder}
        onAddItem={handleAddItem}
      />

      {/* Mobile Section Navigation Drawer */}
      <SectionNavigation
        isCollapsed={false}
        onToggle={() => {}}
        content={previewContent || undefined}
        mobileMode={true}
        isMobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
        onReorder={handleReorder}
        onAddItem={handleAddItem}
      />

      {/* Main Content Area */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        {/* Mobile Menu Button - Fixed bottom-left */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="
            fixed bottom-6 z-50 lg:hidden
            left-6
            w-14 h-14 
            bg-gradient-to-br from-purple-600 to-indigo-600 
            hover:from-purple-700 hover:to-indigo-700
            text-white rounded-full shadow-2xl shadow-purple-500/50
            flex items-center justify-center
            transition-all duration-300 hover:scale-110
          "
          aria-label="Open section menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      {/* Premium Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-50 shadow-xl shadow-gray-200/20 dark:shadow-gray-900/40">
        {/* Floating Action Buttons */}
        <div className="absolute top-full mt-6 right-6 flex flex-col gap-3">
          {/* Preview Button */}
          <button
            onClick={handleOpenPreview}
            disabled={!previewContent}
            className="group relative bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-brand-primary dark:text-brand-accent border-2 border-brand-primary dark:border-brand-accent p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-105"
            title="Preview Resume"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </button>

          {/* Download Button */}
          {resume?.private_token && (
            <button
              onClick={downloadPdf}
              disabled={downloading}
              className="group relative bg-brand-primary hover:bg-brand-primary-hover text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-105"
              title={downloading ? "Generating PDF..." : "Download PDF"}
            >
              {downloading ? (
                <svg
                  className="w-6 h-6 animate-spin"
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
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              )}
            </button>
          )}
        </div>
        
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
                className="text-lg font-medium"
              />
            </div>

            {/* Premium Template Selector - Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <TemplateSelector
                selectedTheme={theme}
                onThemeChange={handleThemeChange}
              />
              {/* Color Scheme Picker */}
              <ColorSchemePicker
                templateTheme={theme}
                selectedScheme={colorScheme}
                onSchemeChange={setColorScheme}
              />
              {dirty && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-full border border-amber-200 dark:border-amber-800">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Unsaved
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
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
            {/* Editor - natural height */}
            <div className="flex-1 min-h-0">
              <ResumeEditor
                initialContent={previewContent || (resume.content as unknown as ResumeContent)}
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
    </div>
  );
}
