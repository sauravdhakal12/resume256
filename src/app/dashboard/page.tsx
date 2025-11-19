'use client';

import React, { useEffect, useMemo, useCallback } from 'react';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import ShareLinksModal from '@/components/sharing/ShareLinksModal';
import EncryptionKeySetup from '@/components/security/EncryptionKeySetup';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DashboardTabs from '@/components/dashboard/DashboardTabs';
import ResumeCard from '@/components/dashboard/ResumeCard';
import EmptyResumeState from '@/components/dashboard/EmptyResumeState';
import Loading from '@/components/common/Loading';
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
  const activeTab = state.resumesView.activeTab || 'all';
  const setActiveTab = useDashboardState().setActiveTab;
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
    createShareLink,
    updateShareLink,
    deleteShareLink,
    getFullShareUrl,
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

  // Filter resumes based on activeTab (client-side filtering)
  const displayedResumes = useMemo(() => {
    if (activeTab === 'archived') {
      return resumes.filter(r => r.is_archived);
    }
    if (activeTab === 'all') {
      return resumes.filter(r => !r.is_archived);
    }
    // For analytics, don't show resumes grid
    return [];
  }, [resumes, activeTab]);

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
        resumeCount={resumes.filter(r => !r.is_archived).length}
        totalViews={resumes.reduce((sum, r) => sum + (r.view_count || 0), 0)}
        hasKey={hasKey}
        isAdding={isAdding}
        onAddDemo={handleAddDemoResumes}
      />

      {/* Tabs for grouping dashboard content */}
      <DashboardTabs
        activeTab={activeTab}
        archivedCount={archivedCount}
        onTabChange={setActiveTab}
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

      {/* Premium Resume Grid or Analytics */}
      {activeTab === 'analytics' ? (
        <div className="rounded-2xl bg-white/70 dark:bg-gray-800/70 p-8 shadow-lg border border-purple-200/30 dark:border-purple-700/30 animate-fade-in">
          {/* TODO: Replace with <DashboardAnalytics resumes={resumes} /> */}
          <div className="text-lg font-semibold text-purple-700 dark:text-purple-300">Analytics coming soon...</div>
        </div>
      ) : displayedResumes.length === 0 && hasKey ? (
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

