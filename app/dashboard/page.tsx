'use client';

import React, { useEffect, useState, useRef } from 'react';
import { ResumeListItem, ResumeTheme, ShareLink } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { getResumeKeySecurely, deleteResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { useToast } from '@/components/ToastContainer';
import { demoResumeContent } from '@/lib/demo-resumes';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import ShareLinksModal from '@/components/ShareLinksModal';
import EncryptionKeySetup from '@/components/EncryptionKeySetup';
import DashboardHeader from '@/components/DashboardHeader';
import ResumeCard from '@/components/ResumeCard';
import EmptyResumeState from '@/components/EmptyResumeState';

export default function AdminDashboard() {
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [includeArchived, setIncludeArchived] = useState(false);
  const [shareModalResumeId, setShareModalResumeId] = useState<string | null>(null);
  const [shareLinks, setShareLinks] = useState<Record<string, ShareLink[]>>({});
  const [loadingShareLinks, setLoadingShareLinks] = useState<Record<string, boolean>>({});
  const [updatingResumeId, setUpdatingResumeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [hasExistingResumes, setHasExistingResumes] = useState(false);
  const [checkingResumes, setCheckingResumes] = useState(true);

  const deleteTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { fetchEncryptedResumes, hasKey, toggleShareable, createEncryptedResume } = useEncryptedResumes();
  const { userPassword, refreshKeyStatus, userId } = useEncryption();
  const { showToast } = useToast();

  // Check if user has any resumes (without decryption) on mount
  useEffect(() => {
    const checkForExistingResumes = async () => {
      try {
        setCheckingResumes(true);
        const response = await fetch('/api/resumes');
        if (response.ok) {
          const data = await response.json();
          setHasExistingResumes(data.length > 0);
        }
      } catch (error) {
        console.error('Error checking for existing resumes:', error);
      } finally {
        setCheckingResumes(false);
      }
    };

    checkForExistingResumes();
  }, []);

  useEffect(() => {
    if (hasKey) {
      fetchResumes();
    }
  }, [includeArchived, hasKey]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }
    };
  }, []);

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const data = await fetchEncryptedResumes(includeArchived);
      setResumes(data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShareLinks = async (resumeId: string) => {
    try {
      setLoadingShareLinks(prev => ({ ...prev, [resumeId]: true }));
      const response = await fetch(`/api/resumes/${resumeId}/share-links`);
      if (response.ok) {
        const links = await response.json();
        setShareLinks(prev => ({ ...prev, [resumeId]: links }));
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

  const handleAddDemoResumes = async () => {
    if (!hasKey) {
      showToast('Encryption key not found. Please set up encryption first.', 'error');
      return;
    }

    setIsAdding(true);

    try {
      // Pick a random theme from template metadata
      const randomTemplate = TEMPLATE_METADATA[Math.floor(Math.random() * TEMPLATE_METADATA.length)];
      const title = `Demo Resume - ${randomTemplate.label}`;

      await createEncryptedResume(title, demoResumeContent, randomTemplate.value, false);

      // Refresh the resumes list
      await fetchResumes();
    } catch (error) {
      console.error('Error adding demo resume:', error);
      showToast('Failed to add demo resume', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const duplicateResume = async (id: string, title: string) => {
    try {
      setUpdatingResumeId(id);
      const response = await fetch(`/api/resumes/${id}/duplicate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const newResume = await response.json();
        // Add the new resume to the list
        setResumes(prevResumes => [newResume, ...prevResumes]);
        showToast('Resume duplicated successfully', 'success');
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
        showToast('Failed to update theme', 'error');
        fetchResumes();
      }
    } catch (error) {
      console.error('Error updating theme:', error);
      showToast('Failed to update theme', 'error');
      fetchResumes();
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

    // If resume is not shareable yet, make it shareable first
    if (resume && !resume.is_shareable) {
      try {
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
        }

        showToast('Resume is now shareable!', 'success');
      } catch (error) {
        console.error('Error making resume shareable:', error);
        showToast('Failed to make resume shareable: ' + (error instanceof Error ? error.message : 'Unknown error'), 'error');
        setUpdatingResumeId(null);
        return; // Don't open modal if we failed to make it shareable
      } finally {
        setUpdatingResumeId(null);
      }
    }

    setShareModalResumeId(resumeId);
    // Fetch share links if not already loaded
    if (!shareLinks[resumeId]) {
      await fetchShareLinks(resumeId);
    }
  };

  const handleCloseShareModal = () => {
    setShareModalResumeId(null);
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

  // Show unified loading spinner
  const isLoading = checkingResumes || (loading && hasKey);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section with Stats */}
      <DashboardHeader
        resumeCount={resumes.length}
        totalViews={resumes.reduce((sum, r) => sum + (r.view_count || 0), 0)}
        hasKey={hasKey}
        isAdding={isAdding}
        onAddDemo={handleAddDemoResumes}
      />

      {/* Encryption Key Setup Banner - Show if user has resumes but no key */}
      {!hasKey && hasExistingResumes && (
        <EncryptionKeySetup
          inline={true}
          hasExistingResumes={true}
          onComplete={async () => {
            await refreshKeyStatus();
            fetchResumes();
          }}
        />
      )}

      {/* Show key setup for new users (no resumes, no key) */}
      {!hasKey && !hasExistingResumes && (
        <EncryptionKeySetup
          inline={true}
          hasExistingResumes={false}
          onComplete={async () => {
            await refreshKeyStatus();
          }}
        />
      )}

      {/* Filter Section - Only show when user has encryption key */}
      {hasKey && (
        <div className="flex items-center space-x-3 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-700">
          <input
            type="checkbox"
            id="includeArchived"
            checked={includeArchived}
            onChange={(e) => setIncludeArchived(e.target.checked)}
            className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 cursor-pointer"
          />
          <label htmlFor="includeArchived" className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
            Show archived resumes
          </label>
        </div>
      )}

      {/* Resume Grid */}
      {resumes.length === 0 && hasKey ? (
        <EmptyResumeState />
      ) : resumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              isUpdating={updatingResumeId === resume.id}
              isConfirmDelete={confirmDeleteId === resume.id}
              onPreview={handlePreview}
              onShare={handleOpenShareModal}
              onDuplicate={duplicateResume}
              onArchive={archiveResume}
              onDelete={handleDeleteClick}
              onThemeChange={updateTheme}
            />
          ))}
        </div>
      ) : null}

      {/* Share Links Modal */}
      {shareModalResumeId && (
        <ShareLinksModal
          isOpen={true}
          onClose={handleCloseShareModal}
          resumeId={shareModalResumeId}
          resumeTitle={resumes.find(r => r.id === shareModalResumeId)?.title || 'Resume'}
          shareLinks={shareLinks[shareModalResumeId] || []}
          loadingShareLinks={loadingShareLinks[shareModalResumeId] || false}
          onCreateLink={createShareLink}
          onUpdateLink={updateShareLink}
          onDeleteLink={deleteShareLink}
          onGetFullUrl={getFullShareUrl}
        />
      )}
    </div>
  );
}

