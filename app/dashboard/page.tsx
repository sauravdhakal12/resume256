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
import Loading from '@/components/Loading';
import { useDashboardActions } from '@/lib/hooks/dashboard/use-dashboard-actions';
import { useShareLinks } from '@/lib/hooks/dashboard/use-share-links';
import { useDashboardState } from '@/lib/contexts/dashboard-state-context';

export default function AdminDashboard() {
  const { fetchEncryptedResumes, hasKey } = useEncryptedResumes();
  const { userPassword, refreshKeyStatus, userId } = useEncryption();
  const {
    state,
    updateResumesView,
    setResumes,
    setLoading,
    setHasExistingResumes,
    setCheckingResumes
  } = useDashboardState();

  // Get state from context
  const includeArchived = state.resumesView.includeArchived;
  const resumes = state.resumesView.resumes;
  const loading = state.resumesView.loading;
  const hasExistingResumes = state.resumesView.hasExistingResumes;
  const checkingResumes = state.resumesView.checkingResumes;

  // Update context when includeArchived changes
  const setIncludeArchived = (value: boolean) => {
    updateResumesView({ includeArchived: value });
  };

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

    // Only check if we haven't checked yet
    if (checkingResumes && !hasExistingResumes && resumes.length === 0) {
      checkForExistingResumes();
    }
  }, []);

  useEffect(() => {
    // Generate a key for this fetch to track if we need to refetch
    const fetchKey = `${includeArchived}-${hasKey}`;
    const lastFetchKey = state.resumesView.lastFetchKey;

    // Only fetch if we have a key and either:
    // 1. We haven't fetched yet (no resumes and not loading)
    // 2. The fetch parameters changed (includeArchived or hasKey changed)
    if (hasKey && (fetchKey !== lastFetchKey || (resumes.length === 0 && !loading))) {
      updateResumesView({ lastFetchKey: fetchKey });
      fetchResumes();
    }
  }, [includeArchived, hasKey]);

  // Show unified loading spinner
  const isLoading = checkingResumes || (loading && hasKey);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loading size="md" />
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

      {/* Premium Filter Section */}
      {hasKey && (
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative flex items-center space-x-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-5 shadow-lg border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center space-x-3 flex-1">
              <div className="relative">
                <input
                  type="checkbox"
                  id="includeArchived"
                  checked={includeArchived}
                  onChange={(e) => setIncludeArchived(e.target.checked)}
                  className="peer w-6 h-6 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-purple-600 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:bg-gray-700 cursor-pointer transition-all duration-300 checked:scale-110"
                />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 peer-checked:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              <label htmlFor="includeArchived" className="text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer select-none">
                Show archived resumes
              </label>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span className="font-medium">Filter</span>
            </div>
          </div>
        </div>
      )}

      {/* Premium Resume Grid */}
      {resumes.length === 0 && hasKey ? (
        <EmptyResumeState />
      ) : resumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
          {resumes.map((resume, index) => (
            <div
              key={resume.id}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 50}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <ResumeCard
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
            </div>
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

