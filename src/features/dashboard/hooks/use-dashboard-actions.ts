'use client';

import { useState, useRef, useEffect } from 'react';
import { ResumeListItem, ResumeTheme } from '@/lib/types';
import { useToast } from '@/components/ui/notifications/ToastContainer';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { getDemoContentForTemplate } from '@/features/resume/data/demo-personas';
import { TEMPLATE_METADATA } from '@/features/resume/utils/template-metadata';
import { getResumeKeySecurely, deleteResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64, decryptResumeTitle } from '@/lib/crypto/encryption';
import { handleRateLimitError } from '@/lib/utils/rate-limit-error';

interface UseDashboardActionsProps {
  resumes: ResumeListItem[];
  setResumes: (updater: (prev: ResumeListItem[]) => ResumeListItem[]) => void;
  fetchResumes: () => Promise<void>;
  hasKey: boolean;
  userPassword: string | null;
  userId: string | null;
}

/**
 * Custom hook for managing dashboard resume actions
 * Handles resume CRUD operations, preview, duplication, archiving, and deletion
 */
export function useDashboardActions({
  resumes,
  setResumes,
  fetchResumes,
  hasKey,
  userPassword,
  userId,
}: UseDashboardActionsProps) {
  const [updatingResumeId, setUpdatingResumeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const deleteTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { showToast } = useToast();
  const { createEncryptedResume, encryptionKey, fetchEncryptedResume } = useEncryptedResumes();

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }
    };
  }, []);

  const handleAddDemoResumes = async () => {
    if (!hasKey || !encryptionKey) {
      showToast('Encryption key not found. Please set up encryption first.', 'error');
      return;
    }

    setIsAdding(true);

    try {
      // Pick a random theme from template metadata
      const randomTemplate = TEMPLATE_METADATA[Math.floor(Math.random() * TEMPLATE_METADATA.length)];
      const title = `Demo Resume - ${randomTemplate.label}`;
      
      // Get the appropriate demo persona content for the selected template
      // (each template has a best-fit persona mapped in TEMPLATE_PERSONA_MAP)
      const demoContent = getDemoContentForTemplate(randomTemplate.value);

      const newResume = await createEncryptedResume(title, demoContent, randomTemplate.value, false);

      // Add the new resume to the list with decrypted title and content
      // (the API returns encrypted data, but we already have the plaintext)
      setResumes(prevResumes => [{
        ...newResume,
        title: title,
        content: demoContent as unknown as string, // Store decrypted content for thumbnail preview
      }, ...prevResumes]);
    } catch (error) {
      console.error('Error adding demo resume:', error);
      showToast('Failed to add demo resume', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const duplicateResume = async (id: string) => {
    if (!encryptionKey) {
      showToast('Encryption key not found', 'error');
      return;
    }

    try {
      setUpdatingResumeId(id);

      // Find the original resume to check if it's shareable
      const originalResume = resumes.find(r => r.id === id);

      // For shareable resumes, we need to decrypt and re-encrypt with master key
      // instead of using the duplicate API (which copies encrypted data as-is)
      if (originalResume?.is_shareable) {
        // Fetch the full resume with decrypted content
        const fullResume = await fetchEncryptedResume(id);

        // Create a new resume with the same content but encrypted with master key
        // This makes it non-shareable by default
        await createEncryptedResume(
          fullResume.title,
          fullResume.content,
          fullResume.theme,
          false, // Not shareable
          fullResume.color_scheme || undefined
        );

        // Refresh the resume list to show the new resume
        await fetchResumes();

        return;
      }

      // For non-shareable resumes, use the regular duplicate API
      const response = await fetch(`/api/resumes/${id}/duplicate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const newResume = await response.json();

        // Decrypt the title before adding to state
        const decryptedTitle = await decryptResumeTitle(
          { ciphertext: newResume.title, iv: newResume.title_iv || '' },
          encryptionKey
        );

        // Add the new resume to the list with decrypted title
        setResumes(prevResumes => [{...newResume, title: decryptedTitle}, ...prevResumes]);
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to duplicate resume', 'error');
        }
      }
    } catch (error) {
      console.error('Error duplicating resume:', error);
      showToast('Failed to duplicate resume', 'error');
    } finally {
      setUpdatingResumeId(null);
    }
  };

  const archiveResume = async (id: string, isArchived: boolean) => {
    try {
      setUpdatingResumeId(id);
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isArchived: !isArchived }),
      });

      if (response.ok) {
        // Update the resume in the local state instead of refetching
        // Always keep all resumes in state - filtering is done client-side
        setResumes(prevResumes =>
          prevResumes.map(r =>
            r.id === id ? { ...r, is_archived: !isArchived } : r
          )
        );
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to archive resume', 'error');
        }
      }
    } catch (error) {
      console.error('Error archiving resume:', error);
      showToast('Failed to archive resume', 'error');
    } finally {
      setUpdatingResumeId(null);
    }
  };

  const handleDeleteClick = (id: string) => {
    // If already in confirm mode for this resume, actually delete it
    if (confirmDeleteId === id) {
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }
      setConfirmDeleteId(null);
      deleteResume(id);
    } else {
      // Enter confirm mode
      setConfirmDeleteId(id);

      // Clear any existing timeout
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }

      // Set timeout to revert after 3 seconds
      deleteTimeoutRef.current = setTimeout(() => {
        setConfirmDeleteId(null);
      }, 3000);
    }
  };

  const deleteResume = async (id: string) => {
    try {
      setUpdatingResumeId(id);
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Clean up per-resume encryption key from IndexedDB if it exists
        if (userId) {
          try {
            await deleteResumeKeySecurely(id, userId);
          } catch (error) {
            // Key might not exist (non-shareable resume), log only metadata
            console.debug('Resume key cleanup', {
              errorType: error instanceof Error ? error.constructor.name : 'Unknown',
              timestamp: new Date().toISOString(),
            });
          }
        }

        // Remove the resume from the local state instead of refetching
        setResumes(prevResumes => prevResumes.filter(r => r.id !== id));
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to delete resume', 'error');
        }
      }
    } catch (error) {
      console.error('Error deleting resume:', error);
      showToast('Failed to delete resume', 'error');
    } finally {
      setUpdatingResumeId(null);
    }
  };

  const updateTheme = async (id: string, theme: ResumeTheme) => {
    try {
      // Optimistically update the UI
      setResumes(prevResumes =>
        prevResumes.map(r =>
          r.id === id ? { ...r, theme } : r
        )
      );

      const response = await fetch(`/api/resumes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme }),
      });

      if (!response.ok) {
        // Revert on error
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to update theme', 'error');
        }
        fetchResumes();
      }
    } catch (error) {
      console.error('Error updating theme:', error);
      showToast('Failed to update theme', 'error');
      fetchResumes();
    }
  };

  const handlePreview = async (resume: ResumeListItem) => {
    if (resume.is_shareable && userPassword && userId) {
      // For shareable resumes, include the encryption key in the URL
      try {
        const cryptoKey = await getResumeKeySecurely(resume.id, userPassword, userId);
        if (cryptoKey) {
          const key = await exportKeyToBase64(cryptoKey);
          const previewUrl = `${window.location.origin}/r/${resume.private_token}#${key}`;
          window.open(previewUrl, '_blank');
        } else {
          // Fallback to preview mode if key not found
          window.open(`/r/${resume.private_token}?preview=true`, '_blank');
        }
      } catch (error) {
        console.error('Error getting encryption key:', error);
        window.open(`/r/${resume.private_token}?preview=true`, '_blank');
      }
    } else {
      // For non-shareable resumes, use preview mode
      window.open(`/r/${resume.private_token}?preview=true`, '_blank');
    }
  };

  return {
    // State
    updatingResumeId,
    confirmDeleteId,
    isAdding,
    
    // Actions
    handleAddDemoResumes,
    duplicateResume,
    archiveResume,
    handleDeleteClick,
    updateTheme,
    handlePreview,
  };
}

