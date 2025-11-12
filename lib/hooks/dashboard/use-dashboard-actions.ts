'use client';

import { useState, useRef, useEffect } from 'react';
import { ResumeListItem, ResumeTheme } from '@/lib/types';
import { useToast } from '@/components/ToastContainer';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { demoResumeContent } from '@/lib/demo-resumes';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import { getResumeKeySecurely, deleteResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64, decryptResumeTitle } from '@/lib/crypto/encryption';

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
  const { createEncryptedResume, encryptionKey } = useEncryptedResumes();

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

      const newResume = await createEncryptedResume(title, demoResumeContent, randomTemplate.value, false);

      // Decrypt the title before adding to state
      const decryptedTitle = await decryptResumeTitle(
        { ciphertext: newResume.title, iv: newResume.title_iv || '' },
        encryptionKey
      );

      // Add the new resume to the list with decrypted title
      setResumes(prevResumes => [{...newResume, title: decryptedTitle}, ...prevResumes]);
      showToast('Demo resume added successfully', 'success');
    } catch (error) {
      console.error('Error adding demo resume:', error);
      showToast('Failed to add demo resume', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const duplicateResume = async (id: string, title: string) => {
    if (!encryptionKey) {
      showToast('Encryption key not found', 'error');
      return;
    }

    try {
      setUpdatingResumeId(id);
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
        showToast('Resume duplicated successfully', 'success');
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        showToast('Failed to duplicate resume', 'error');
      }
    } catch (error) {
      console.error('Error duplicating resume:', error);
      showToast('Failed to duplicate resume', 'error');
    } finally {
      setUpdatingResumeId(null);
    }
  };

  const archiveResume = async (id: string, isArchived: boolean, includeArchived: boolean) => {
    try {
      setUpdatingResumeId(id);
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isArchived: !isArchived }),
      });

      if (response.ok) {
        // Update the resume in the local state instead of refetching
        setResumes(prevResumes => {
          // If we're not showing archived and we just archived it, remove it from the list
          if (!includeArchived && !isArchived) {
            return prevResumes.filter(r => r.id !== id);
          }
          // Otherwise, update the is_archived flag
          return prevResumes.map(r =>
            r.id === id ? { ...r, is_archived: !isArchived } : r
          );
        });
        showToast(isArchived ? 'Resume unarchived' : 'Resume archived', 'success');
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        showToast('Failed to archive resume', 'error');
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
        showToast('Resume deleted successfully', 'success');
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        showToast('Failed to delete resume', 'error');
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
        if (response.status === 429) {
          const errorData = await response.json();
          const retryAfter = errorData.retryAfter || 0;
          const waitTime = retryAfter < 60
            ? `${retryAfter} seconds`
            : `${Math.ceil(retryAfter / 60)} minutes`;
          showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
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

