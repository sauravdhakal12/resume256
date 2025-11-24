'use client';

import { useState } from 'react';
import { ShareLink, Resume, ResumeContent } from '@/lib/types';
import { useToast } from '@/components/common/ToastContainer';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { handleRateLimitError } from '@/lib/utils/rate-limit-error';

interface UseShareLinksProps {
  userPassword: string | null;
  userId: string | null;
  resumes: Resume[];
  setResumes: (updater: (prev: Resume[]) => Resume[]) => void;
}

/**
 * Custom hook for managing share links in the dashboard
 * Handles share link CRUD operations, modal state, and shareability toggling
 */
export function useShareLinks({ userPassword, userId, resumes, setResumes }: UseShareLinksProps) {
  const [shareModalResumeId, setShareModalResumeId] = useState<string | null>(null);
  const [shareLinks, setShareLinks] = useState<Record<string, ShareLink[]>>({});
  const [loadingShareLinks, setLoadingShareLinks] = useState<Record<string, boolean>>({});
  const [updatingResumeId, setUpdatingResumeId] = useState<string | null>(null);
  
  const { showToast } = useToast();
  const { toggleShareable } = useEncryptedResumes();

  const fetchShareLinks = async (resumeId: string) => {
    try {
      setLoadingShareLinks(prev => ({ ...prev, [resumeId]: true }));
      const response = await fetch(`/api/resumes/${resumeId}/share-links`);
      if (response.ok) {
        const links = await response.json();
        setShareLinks(prev => ({ ...prev, [resumeId]: links }));
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to load share links', 'error');
        }
      }
    } catch (error) {
      console.error('Error fetching share links:', error);
      showToast('Failed to load share links', 'error');
    } finally {
      setLoadingShareLinks(prev => ({ ...prev, [resumeId]: false }));
    }
  };

  const createShareLink = async (resumeId: string, label?: string, alias?: string) => {
    try {
      const response = await fetch(`/api/resumes/${resumeId}/share-links`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label, alias }),
      });

      if (response.ok) {
        const newLink = await response.json();
        setShareLinks(prev => ({
          ...prev,
          [resumeId]: [newLink, ...(prev[resumeId] || [])],
        }));
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          const error = await response.json();
          showToast(error.error || 'Failed to create share link', 'error');
        }
      }
    } catch (error) {
      console.error('Error creating share link:', error);
      showToast('Failed to create share link', 'error');
    }
  };

  const updateShareLink = async (linkId: string, resumeId: string, newAlias: string) => {
    try {
      const response = await fetch(`/api/share-links/${linkId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alias: newAlias }),
      });

      if (response.ok) {
        const updatedLink = await response.json();
        setShareLinks(prev => ({
          ...prev,
          [resumeId]: (prev[resumeId] || []).map(link =>
            link.id === linkId ? updatedLink : link
          ),
        }));
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          const error = await response.json();
          showToast(error.error || 'Failed to update alias', 'error');
        }
      }
    } catch (error) {
      console.error('Error updating share link:', error);
      showToast('Failed to update alias', 'error');
    }
  };

  const deleteShareLink = async (linkId: string, resumeId: string) => {
    try {
      const response = await fetch(`/api/share-links/${linkId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setShareLinks(prev => ({
          ...prev,
          [resumeId]: (prev[resumeId] || []).filter(link => link.id !== linkId),
        }));
      } else {
        const rateLimitError = await handleRateLimitError(response);
        if (rateLimitError) {
          showToast(rateLimitError, 'error');
        } else {
          showToast('Failed to delete share link', 'error');
        }
      }
    } catch (error) {
      console.error('Error deleting share link:', error);
      showToast('Failed to delete share link', 'error');
    }
  };

  const getFullShareUrl = async (token: string, resumeId: string): Promise<string | null> => {
    if (!userPassword || !userId) {
      return null;
    }

    try {
      const cryptoKey = await getResumeKeySecurely(resumeId, userPassword, userId);
      if (!cryptoKey) {
        return null;
      }

      const key = await exportKeyToBase64(cryptoKey);
      return `${window.location.origin}/r/${token}#${key}`;
    } catch (error) {
      console.error('Error preparing share link:', error);
      return null;
    }
  };

  const handleToggleShareable = async (id: string, currentShareable: boolean) => {
    try {
      setUpdatingResumeId(id);
      await toggleShareable(id, !currentShareable);

      // Update the resume in the local state instead of refetching
      setResumes(prevResumes =>
        prevResumes.map(r =>
          r.id === id ? { ...r, is_shareable: !currentShareable } : r
        )
      );

      if (!currentShareable) {
        showToast('Resume is now shareable!', 'success');
      } else {
        showToast('Resume is no longer shareable. All share links have been removed.', 'info');
      }
    } catch (error) {
      console.error('Error toggling shareable:', error);
      showToast('Failed to toggle shareable: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
    } finally {
      setUpdatingResumeId(null);
    }
  };

  const handleOpenShareModal = async (resumeId: string) => {
    const resume = resumes.find(r => r.id === resumeId);

    // Open modal immediately for instant feedback
    setShareModalResumeId(resumeId);

    // If resume is not shareable yet, make it shareable first
    if (resume && !resume.is_shareable) {
      try {
        setLoadingShareLinks(prev => ({ ...prev, [resumeId]: true }));
        setUpdatingResumeId(resumeId);

        // Optimistic update - update UI immediately
        setResumes(prevResumes =>
          prevResumes.map(r =>
            r.id === resumeId ? { ...r, is_shareable: true } : r
          )
        );

        // Make resume shareable AND create first share link in one API call
        // Don't pass existingResumeData - let toggleShareable fetch from DB to ensure we have valid decrypted content
        // This prevents issues where local state might have encrypted content (e.g., newly created demo resumes)
        const result = await toggleShareable(
          resumeId,
          true,
          undefined, // Don't pass local data - fetch from DB instead
          {
            createShareLink: true,
            shareLinkLabel: 'Default',
          }
        );

        // Update local state with the created share link
        if (result.shareLink) {
          setShareLinks(prev => ({
            ...prev,
            [resumeId]: [result.shareLink],
          }));
        }

        setLoadingShareLinks(prev => ({ ...prev, [resumeId]: false }));
      } catch (error) {
        // Revert optimistic update on error
        setResumes(prevResumes =>
          prevResumes.map(r =>
            r.id === resumeId ? { ...r, is_shareable: false } : r
          )
        );
        console.error('Error making resume shareable:', error);
        showToast('Failed to make resume shareable: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
        setShareModalResumeId(null); // Close modal on error
        setLoadingShareLinks(prev => ({ ...prev, [resumeId]: false }));
      } finally {
        setUpdatingResumeId(null);
      }
    } else {
      // Resume is already shareable, fetch share links if not cached
      if (!shareLinks[resumeId]) {
        fetchShareLinks(resumeId); // Run in background, don't await
      }
    }
  };

  const handleCloseShareModal = () => {
    setShareModalResumeId(null);
  };

  return {
    // State
    shareModalResumeId,
    shareLinks,
    loadingShareLinks,
    updatingShareResumeId: updatingResumeId,
    
    // Actions
    fetchShareLinks,
    createShareLink,
    updateShareLink,
    deleteShareLink,
    getFullShareUrl,
    handleToggleShareable,
    handleOpenShareModal,
    handleCloseShareModal,
  };
}

