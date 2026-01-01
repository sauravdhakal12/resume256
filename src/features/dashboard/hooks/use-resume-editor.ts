import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Resume, ResumeContent, ResumeTheme, ResumeListItem } from '@/lib/types';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { getColorScheme } from '@/features/resume/schemes/resume-colors';

type ResumeWithContent = Omit<Resume, "content"> & { content: string | ResumeContent };

interface UseResumeEditorOptions {
  resumeId: string;
  fetchEncryptedResume: (id: string) => Promise<ResumeWithContent>;
  updateEncryptedResume: (
    id: string,
    title: string,
    content: ResumeContent,
    options?: { theme?: ResumeTheme; colorScheme?: string; animationEnabled?: boolean }
  ) => Promise<void>;
  hasKey: boolean;
  encryptionKey: CryptoKey | null;
  userPassword: string | null;
  userId: string | null;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  cachedResume?: ResumeListItem | null; // Optional cached resume from context
}

interface UseResumeEditorReturn {
  resume: ResumeWithContent | null;
  title: string;
  setTitle: (title: string) => void;
  theme: ResumeTheme;
  setTheme: (theme: ResumeTheme) => void;
  colorScheme: string;
  setColorScheme: (scheme: string) => void;
  animationEnabled: boolean;
  setAnimationEnabled: (enabled: boolean) => void;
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
 * Implements Stale-While-Revalidate (SWR) pattern for optimal UX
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
  cachedResume,
}: UseResumeEditorOptions): UseResumeEditorReturn {
  const router = useRouter();
  const [resume, setResume] = useState<ResumeWithContent | null>(null);
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('amber');
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(null);
  const [encryptionKeyBase64, setEncryptionKeyBase64] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [dirty, setDirty] = useState(false);
  const initialContentRef = useRef<string>('');
  const initialThemeRef = useRef<ResumeTheme>('professional');
  const initialColorSchemeRef = useRef<string>('amber');
  const initialAnimationEnabledRef = useRef<boolean>(true);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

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

  // Load resume data into state
  useEffect(() => {
    if (!hasKey) return;

    let isMounted = true;

    const loadResume = async () => {
      try {
        // Use cached data if available AND content is already decrypted, otherwise fetch from API
        // This handles cases where cached resume might have encrypted content (e.g., newly added demo resumes)
        const dataSource = (cachedResume && cachedResume.id === resumeId && typeof cachedResume.content !== 'string')
          ? cachedResume
          : await fetchEncryptedResumeRef.current(resumeId);

        if (!isMounted) return;

        // Validate content is decrypted
        if (typeof dataSource.content === 'string') {
          throw new Error('Failed to decrypt resume content');
        }

        // Set all state from data
        setResume(dataSource as Resume);
        setTitle(dataSource.title);

        const resumeTheme = (dataSource.theme as ResumeTheme) || 'professional';
        const validColorScheme = getColorScheme(resumeTheme, (dataSource as Resume).color_scheme);

        setTheme(resumeTheme);
        setColorScheme(validColorScheme.id);
        setAnimationEnabled((dataSource as Resume).animation_enabled ?? true);
        setPreviewContent(dataSource.content as ResumeContent);
        initialContentRef.current = JSON.stringify(dataSource.content);
        initialThemeRef.current = resumeTheme;
        initialColorSchemeRef.current = validColorScheme.id;
        initialAnimationEnabledRef.current = (dataSource as Resume).animation_enabled ?? true;

        // Get encryption key for PDF generation
        let keyToExport: CryptoKey | null = null;
        if (dataSource.is_shareable && userPassword && userId) {
          keyToExport = await getResumeKeySecurely(resumeId, userPassword, userId);
        } else {
          keyToExport = encryptionKey;
        }
        if (keyToExport) {
          const keyBase64 = await exportKeyToBase64(keyToExport);
          setEncryptionKeyBase64(keyBase64);
        }

        setLoading(false);
      } catch (error) {
        if (!isMounted) return;
        console.error('Error loading resume:', error);
        showToastRef.current(
          'Failed to load resume: ' + (error instanceof Error ? error.message : 'Unknown error'),
          'error'
        );
        routerRef.current.push('/dashboard');
        setLoading(false);
      }
    };

    loadResume();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasKey, resumeId]);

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
    async (content: ResumeContent, isAutoSave = false) => {
      if (!title.trim()) {
        if (!isAutoSave) {
          showToast('Please enter a resume title', 'error');
        }
        return;
      }

      if (!hasKey) {
        if (!isAutoSave) {
          showToast('Encryption key not found. Please refresh the page.', 'error');
        }
        return;
      }

      setSaving(true);
      try {
        await updateEncryptedResume(resumeId, title, content, { theme, colorScheme, animationEnabled });
        setDirty(false);
        initialContentRef.current = JSON.stringify(content);
        initialThemeRef.current = theme;
        initialColorSchemeRef.current = colorScheme;
        initialAnimationEnabledRef.current = animationEnabled;
      } catch (error) {
        console.error('Error updating resume:', error);
        if (!isAutoSave) {
          showToast(
            'Failed to update resume: ' + (error instanceof Error ? error.message : 'Unknown error'),
            'error'
          );
        }
      } finally {
        setSaving(false);
      }
    },
    [title, hasKey, resumeId, updateEncryptedResume, showToast, theme, colorScheme, animationEnabled]
  );

  // Save current content
  const saveCurrent = useCallback(async () => {
    if (!previewContent) return;
    await handleSave(previewContent);
  }, [previewContent, handleSave]);

  // Auto-save with debouncing (2.5 seconds after last change)
  useEffect(() => {
    // Check if theme or colorScheme has changed
    const themeChanged = theme !== initialThemeRef.current;
    const colorSchemeChanged = colorScheme !== initialColorSchemeRef.current;
    const animationChanged = animationEnabled !== initialAnimationEnabledRef.current;
    const hasChanges = dirty || themeChanged || colorSchemeChanged || animationChanged;

    // Don't auto-save if no changes or already saving
    if (!hasChanges || saving || !previewContent) {
      return;
    }

    // Clear existing timer
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    // Set new timer for auto-save
    autoSaveTimerRef.current = setTimeout(() => {
      handleSave(previewContent, true);
    }, 2500);

    // Cleanup timer on unmount or when dependencies change
    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [dirty, theme, colorScheme, animationEnabled, saving, previewContent, handleSave]);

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
    animationEnabled,
    setAnimationEnabled,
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

