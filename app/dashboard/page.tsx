'use client';

import React, { useEffect, useState } from 'react';
import { ResumeListItem } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import ShareLinksModal from '@/components/ShareLinksModal';
import EncryptionKeySetup from '@/components/EncryptionKeySetup';
import DashboardHeader from '@/components/DashboardHeader';
import ResumeCard from '@/components/ResumeCard';
import EmptyResumeState from '@/components/EmptyResumeState';
import { useDashboardActions } from '@/lib/hooks/dashboard/use-dashboard-actions';
import { useShareLinks } from '@/lib/hooks/dashboard/use-share-links';

export default function AdminDashboard() {
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [includeArchived, setIncludeArchived] = useState(false);
  const [hasExistingResumes, setHasExistingResumes] = useState(false);
  const [checkingResumes, setCheckingResumes] = useState(true);

  const { fetchEncryptedResumes, hasKey } = useEncryptedResumes();
  const { userPassword, refreshKeyStatus, userId } = useEncryption();

  // Define fetchResumes before hooks that depend on it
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

  // Initialize dashboard actions hook
  const {
    updatingResumeId,
    confirmDeleteId,
    isAdding,
    handleAddDemoResumes,
    duplicateResume,
    archiveResume,
    handleDeleteClick,
    updateTheme,
    handlePreview,
  } = useDashboardActions({
    resumes,
    setResumes,
    fetchResumes,
    hasKey,
    userPassword,
    userId,
  });

  // Initialize share links hook
  const {
    shareModalResumeId,
    shareLinks,
    loadingShareLinks,
    updatingShareResumeId,
    fetchShareLinks,
    createShareLink,
    updateShareLink,
    deleteShareLink,
    getFullShareUrl,
    handleToggleShareable,
    handleOpenShareModal,
    handleCloseShareModal,
  } = useShareLinks({
    userPassword,
    userId,
    resumes,
    setResumes,
  });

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
              isUpdating={updatingResumeId === resume.id || updatingShareResumeId === resume.id}
              isConfirmDelete={confirmDeleteId === resume.id}
              onPreview={handlePreview}
              onShare={handleOpenShareModal}
              onDuplicate={duplicateResume}
              onArchive={(id, isArchived) => archiveResume(id, isArchived, includeArchived)}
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

