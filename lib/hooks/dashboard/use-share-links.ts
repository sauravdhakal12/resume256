'use client';

import { useState } from 'react';
import { ShareLink } from '@/lib/types';
import { useToast } from '@/components/ToastContainer';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';

interface UseShareLinksProps {
  userPassword: string | null;
  userId: string | null;
  resumes: any[];
  setResumes: (updater: (prev: any[]) => any[]) => void;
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
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        showToast('Failed to load share links', 'error');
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
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to create share link', 'error');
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
        showToast('Alias updated successfully!', 'success');
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to update alias', 'error');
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
        showToast('Share link deleted', 'success');
      } else if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        showToast(`Too many requests. Please wait ${waitTime} before trying again.`, 'error');
      } else {
        showToast('Failed to delete share link', 'error');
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
      const result = await toggleShareable(id, !currentShareable);

      // Update the resume in the local state instead of refetching
      setResumes(prevResumes =>
        prevResumes.map(r =>
          r.id === id ? { ...r, is_shareable: !currentShareable } : r
        )
      );

      // If making shareable, automatically create the first share link
      if (!currentShareable && result.encryptionKey) {
        const resume = resumes.find(r => r.id === id);
        if (resume) {
          // Create the first share link
          await createShareLink(id, 'Default');
          showToast('Resume is now shareable!', 'success');
        }
      } else if (currentShareable) {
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
        const result = await toggleShareable(resumeId, true);

        // Update the resume in the local state
        setResumes(prevResumes =>
          prevResumes.map(r =>
            r.id === resumeId ? { ...r, is_shareable: true } : r
          )
        );

        // Create the first share link automatically
        if (result.encryptionKey) {
          await createShareLink(resumeId, 'Default');
          // No need to fetch - createShareLink already updates local state
        }

        showToast('Resume is now shareable!', 'success');
      } catch (error) {
        console.error('Error making resume shareable:', error);
        showToast('Failed to make resume shareable: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
        setShareModalResumeId(null); // Close modal on error
      } finally {
        setUpdatingResumeId(null);
        setLoadingShareLinks(prev => ({ ...prev, [resumeId]: false }));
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

