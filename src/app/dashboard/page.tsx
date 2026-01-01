'use client';

import React, { useEffect, useMemo, useCallback, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import ShareLinksModal from '@/features/resume/components/sharing/ShareLinksModal';
import EncryptionKeySetup from '@/features/resume/components/security/EncryptionKeySetup';
import { DashboardHeader } from '@/features/dashboard/components';
import { DashboardTabs } from '@/features/dashboard/components';
import { ResumeCard } from '@/features/dashboard/components';
import { EmptyResumeState } from '@/features/dashboard/components';
import Loading from '@/components/ui/loaders/Loading';
import { useDashboardActions } from '@/features/dashboard/hooks/use-dashboard-actions';
import { useShareLinks } from '@/features/dashboard/hooks/use-share-links';
import { useDashboardState } from '@/features/dashboard/context/dashboard-state-context';
import { createResume256Json, downloadJson } from '@/features/resume/utils/json-export-import';
import { ResumeContent } from '@/lib/types';

export default function AdminDashboard() {
  const pathname = usePathname();
  const { fetchEncryptedResumes, hasKey } = useEncryptedResumes();
  const { userPassword, refreshKeyStatus, userId, isLoading: encryptionLoading } = useEncryption();
  const {
    state,
    setResumes,
    setLoading,
    setHasExistingResumes,
    setCheckingResumes
  } = useDashboardState();

  // Track previous pathname to detect navigation to dashboard
  const prevPathnameRef = useRef<string | null>(null);
  // Track if we've fetched for the current session to avoid refetching on every render
  const hasFetchedRef = useRef(false);

  // Get state from context
  const activeTab = state.resumesView.activeTab || 'all';
  const setActiveTab = useDashboardState().setActiveTab;
  const resumes = state.resumesView.resumes;
  const loading = state.resumesView.loading;
  const hasExistingResumes = state.resumesView.hasExistingResumes;
  const checkingResumes = state.resumesView.checkingResumes;

  // Define fetchResumes before hooks that depend on it
  // Always fetch ALL resumes (including archived) and filter client-side
  const fetchResumes = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchEncryptedResumes(true); // Always fetch all resumes
      setResumes(data);
      // Update hasExistingResumes based on fetched data
      setHasExistingResumes(data.length > 0);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  }, [fetchEncryptedResumes, setLoading, setResumes, setHasExistingResumes]);

  // Initialize dashboard actions hook
  const {
    updatingResumeId,
    confirmDeleteId,
    isAdding,
    handleAddDemoResumes,
    duplicateResume,
    archiveResume,
    handleDeleteClick,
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

  // Handle JSON export
  const handleExportJson = useCallback((resumeId: string) => {
    const resume = resumes.find(r => r.id === resumeId);
    if (!resume) {
      console.error('Resume not found');
      return;
    }

    try {
      const jsonData = createResume256Json(
        resume.title,
        resume.content as unknown as ResumeContent,
        resume.theme,
        resume.color_scheme
      );
      
      // Create filename from title (sanitized)
      const filename = resume.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      downloadJson(jsonData, `resume256_${filename}`);
    } catch (error) {
      console.error('Error exporting resume:', error);
    }
  }, [resumes]);

  // Check if user has any resumes (without decryption) on mount
  // Only needed when user doesn't have encryption key yet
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

    // Wait for encryption loading to complete
    if (encryptionLoading) {
      return;
    }

    // If user has encryption key, skip this check - fetchResumes will handle it
    if (hasKey && checkingResumes) {
      setCheckingResumes(false);
      return;
    }

    // Only check if we haven't checked yet and user has no key
    if (!hasKey && checkingResumes && !hasExistingResumes && resumes.length === 0) {
      checkForExistingResumes();
    }
  }, [encryptionLoading, hasKey, checkingResumes, hasExistingResumes, resumes.length]);

  // Fetch resumes when navigating to dashboard or when hasKey becomes available
  // This ensures we always have fresh data when returning to the dashboard
  useEffect(() => {
    const isNavigatingToDashboard = prevPathnameRef.current !== null &&
                                     prevPathnameRef.current !== pathname &&
                                     pathname === '/dashboard';

    // Fetch if:
    // 1. We have a key AND
    // 2. Either we're navigating to dashboard OR we haven't fetched yet
    if (hasKey && (isNavigatingToDashboard || !hasFetchedRef.current)) {
      fetchResumes();
      hasFetchedRef.current = true;
    }

    // Update previous pathname
    prevPathnameRef.current = pathname;
  }, [pathname, hasKey, fetchResumes]);

  // Calculate archived count
  const archivedCount = useMemo(() => {
    return resumes.filter(r => r.is_archived).length;
  }, [resumes]);

  // Filter resumes based on activeTab (client-side filtering)
  const displayedResumes = useMemo(() => {
    if (activeTab === 'archived') {
      return resumes.filter(r => r.is_archived);
    }
    // Default to 'all' - show non-archived resumes
    return resumes.filter(r => !r.is_archived);
  }, [resumes, activeTab]);

  // Show unified loading spinner only when we have no data yet (initial load)
  // When refetching, keep existing resumes visible (stale-while-revalidate pattern)
  const isLoading = checkingResumes || (loading && hasKey && resumes.length === 0);

  if (isLoading) {
    return (
      <div className="fixed top-0 right-0 bottom-0 left-64 z-50 flex items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section - Only show when user has encryption key */}
      {hasKey && (
        <DashboardHeader
          hasKey={hasKey}
          isAdding={isAdding}
          onAddDemo={handleAddDemoResumes}
        />
      )}

      {/* Tabs for grouping dashboard content - only show when user has resumes */}
      {hasKey && resumes.length > 0 && (
        <DashboardTabs
          activeTab={activeTab}
          archivedCount={archivedCount}
          onTabChange={setActiveTab}
        />
      )}

      {/* Encryption Key Setup Banner - Show if user has resumes but no key */}
      {!hasKey && hasExistingResumes && (
        <EncryptionKeySetup
          inline={true}
          hasExistingResumes={true}
          onComplete={async () => {
            await refreshKeyStatus();
            // fetchResumes() will be called automatically by useEffect when hasKey changes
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

      {/* Premium Resume Grid */}
      {displayedResumes.length === 0 && hasKey ? (
        <EmptyResumeState variant={activeTab} />
      ) : displayedResumes.length > 0 ? (
        <div className="grid lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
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
                onArchive={archiveResume}
                onDelete={handleDeleteClick}
                onExport={handleExportJson}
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

