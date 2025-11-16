import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Resume, ResumeContent, ResumeTheme } from '@/lib/types';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { getColorScheme } from '@/lib/resume-colors';

type ResumeWithContent = Omit<Resume, "content"> & { content: string | ResumeContent };

interface UseResumeEditorOptions {
  resumeId: string;
  fetchEncryptedResume: (id: string) => Promise<ResumeWithContent>;
  updateEncryptedResume: (
    id: string,
    title: string,
    content: ResumeContent,
    options?: { theme?: ResumeTheme; colorScheme?: string }
  ) => Promise<void>;
  hasKey: boolean;
  encryptionKey: CryptoKey | null;
  userPassword: string | null;
  userId: string | null;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

interface UseResumeEditorReturn {
  resume: ResumeWithContent | null;
  title: string;
  setTitle: (title: string) => void;
  theme: ResumeTheme;
  setTheme: (theme: ResumeTheme) => void;
  colorScheme: string;
  setColorScheme: (scheme: string) => void;
  loading: boolean;
  saving: boolean;
  previewContent: ResumeContent | null;
  encryptionKeyBase64: string;
  activeTab: 'editor' | 'preview';
  setActiveTab: (tab: 'editor' | 'preview') => void;
  dirty: boolean;
  handleContentChange: (content: ResumeContent) => void;
  handleSave: (content: ResumeContent) => Promise<void>;
  saveCurrent: () => Promise<void>;
  handleCancel: () => void;
}

/**
 * Hook for managing resume editor state and actions
 * Handles resume fetching, saving, dirty tracking, and keyboard shortcuts
 */
export function useResumeEditor({
  resumeId,
  fetchEncryptedResume,
  updateEncryptedResume,
  hasKey,
  encryptionKey,
  userPassword,
  userId,
  showToast,
}: UseResumeEditorOptions): UseResumeEditorReturn {
  const router = useRouter();
  const [resume, setResume] = useState<ResumeWithContent | null>(null);
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('amber');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(null);
  const [encryptionKeyBase64, setEncryptionKeyBase64] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [dirty, setDirty] = useState(false);
  const initialContentRef = useRef<string>('');

  // Stable refs for callbacks
  const fetchEncryptedResumeRef = useRef(fetchEncryptedResume);
  const showToastRef = useRef(showToast);
  const routerRef = useRef(router);

  useEffect(() => {
    fetchEncryptedResumeRef.current = fetchEncryptedResume;
  }, [fetchEncryptedResume]);

  useEffect(() => {
    showToastRef.current = showToast;
    routerRef.current = router;
  }, [showToast, router]);

  // Fetch resume on mount
  const fetchResume = useCallback(async () => {
    try {
      const data = await fetchEncryptedResumeRef.current(resumeId);

      // Validate that content is a proper ResumeContent object
      // If decryption failed, data.content will be a string like '[Decryption Failed]'
      if (typeof data.content === 'string') {
        throw new Error('Failed to decrypt resume content');
      }

      setResume(data as Resume);
      setTitle(data.title);

      // Validate color scheme is available for the template
      const resumeTheme = (data.theme as ResumeTheme) || 'professional';
      const validColorScheme = getColorScheme(resumeTheme, (data as Resume).color_scheme);

      setTheme(resumeTheme);
      setColorScheme(validColorScheme.id);
      setPreviewContent(data.content as ResumeContent);
      initialContentRef.current = JSON.stringify(data.content);

      // Get the encryption key for PDF generation
      let keyToExport: CryptoKey | null = null;

      if (data.is_shareable && userPassword && userId) {
        // For shareable resumes, get the per-resume key
        keyToExport = await getResumeKeySecurely(resumeId, userPassword, userId);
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
      showToastRef.current(
        'Failed to load resume: ' + (error instanceof Error ? error.message : 'Unknown error'),
        'error'
      );
      routerRef.current.push('/dashboard');
    } finally {
      setLoading(false);
    }
  }, [resumeId, encryptionKey, userPassword, userId]);

  useEffect(() => {
    if (hasKey) {
      fetchResume();
    }
  }, [hasKey, fetchResume]);

  // Handle content changes and dirty tracking
  const handleContentChange = (content: ResumeContent) => {
    setPreviewContent(content);
    try {
      setDirty(JSON.stringify(content) !== initialContentRef.current);
    } catch {
      setDirty(true);
    }
  };

  // Save resume
  const handleSave = useCallback(
    async (content: ResumeContent) => {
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
        await updateEncryptedResume(resumeId, title, content, { theme, colorScheme });
        setDirty(false);
        initialContentRef.current = JSON.stringify(content);
      } catch (error) {
        console.error('Error updating resume:', error);
        showToast(
          'Failed to update resume: ' + (error instanceof Error ? error.message : 'Unknown error'),
          'error'
        );
      } finally {
        setSaving(false);
      }
    },
    [title, hasKey, resumeId, updateEncryptedResume, showToast, theme, colorScheme]
  );

  // Save current content
  const saveCurrent = useCallback(async () => {
    if (!previewContent) return;
    await handleSave(previewContent);
  }, [previewContent, handleSave]);

  // Keyboard shortcut for save (Cmd/Ctrl+S)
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

  // Handle cancel with dirty check
  const handleCancel = () => {
    if (dirty && !confirm('Discard unsaved changes?')) return;
    router.push('/dashboard');
  };

  return {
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
  };
}

