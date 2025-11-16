'use client';

import React, { useEffect, useState, useMemo, useCallback } from 'react';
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
  // Always fetch ALL resumes (including archived) and filter client-side
  const fetchResumes = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchEncryptedResumes(true); // Always fetch all resumes
      setResumes(data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  }, [fetchEncryptedResumes, setLoading, setResumes]);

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
    const fetchKey = `${hasKey}`;
    const lastFetchKey = state.resumesView.lastFetchKey;

    // Only fetch if we have a key and either:
    // 1. We haven't fetched yet (no resumes and not loading)
    // 2. hasKey changed (user just set up encryption)
    if (hasKey && (fetchKey !== lastFetchKey || (resumes.length === 0 && !loading))) {
      updateResumesView({ lastFetchKey: fetchKey });
      fetchResumes();
    }
  }, [hasKey]); // Removed includeArchived - we filter client-side now

  // Calculate archived count
  const archivedCount = useMemo(() => {
    return resumes.filter(r => r.is_archived).length;
  }, [resumes]);

  // Filter resumes based on includeArchived toggle (client-side filtering)
  const displayedResumes = useMemo(() => {
    if (includeArchived) {
      return resumes; // Show all resumes
    }
    return resumes.filter(r => !r.is_archived); // Show only non-archived
  }, [resumes, includeArchived]);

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
        resumeCount={displayedResumes.length}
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

      {/* Luxury Archive Filter Toggle */}
      {hasKey && archivedCount > 0 && (
        <div className="relative group">
          {/* Premium glow effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <button
            onClick={() => setIncludeArchived(!includeArchived)}
            className="relative flex items-center justify-between bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-3 shadow-lg border border-purple-200/30 dark:border-purple-700/30 hover:shadow-xl transition-all duration-300 w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/30"
            aria-label={includeArchived ? 'Hide archived resumes' : 'Show archived resumes'}
            aria-pressed={includeArchived}
          >
            {/* Left side: Icon and Label */}
            <div className="flex items-center gap-2.5">
              {/* Archive Icon with pulse animation when archived items exist */}
              <div className={`relative ${archivedCount > 0 && includeArchived ? 'animate-pulse' : ''}`}>
                <div className={`p-2 rounded-xl transition-all duration-300 ${
                  includeArchived
                    ? 'bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <svg
                    className={`w-4 h-4 transition-all duration-300 ${
                      includeArchived
                        ? 'text-white rotate-0'
                        : 'text-gray-600 dark:text-gray-400 -rotate-12'
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                {/* Glow effect when active */}
                {includeArchived && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 blur-sm opacity-40 animate-glow-pulse pointer-events-none"></div>
                )}
              </div>

              {/* Label and Count */}
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Show Archived Resumes
                </span>
                {includeArchived && archivedCount > 0 && (
                  <span className="text-xs font-medium text-purple-600 dark:text-purple-400 animate-fade-in">
                    {archivedCount} archived {archivedCount === 1 ? 'resume' : 'resumes'} visible
                  </span>
                )}
              </div>
            </div>

            {/* Right side: Compact Toggle Switch (Visual Only) */}
            <div className="relative flex items-center">
              {/* Toggle Track */}
              <div className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                includeArchived
                  ? 'bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 shadow-md'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}>
                {/* Toggle Thumb */}
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 transform ${
                  includeArchived ? 'translate-x-5' : 'translate-x-0'
                } flex items-center justify-center`}>
                  {/* Checkmark icon when active */}
                  {includeArchived && (
                    <svg className="w-2.5 h-2.5 text-purple-600 animate-scale-in" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Premium Resume Grid */}
      {displayedResumes.length === 0 && hasKey ? (
        <EmptyResumeState />
      ) : displayedResumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
          {displayedResumes.map((resume, index) => (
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

