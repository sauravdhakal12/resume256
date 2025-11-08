'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ResumeListItem, ResumeTheme, ShareLink, ResumeContent } from '@/lib/types';
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { getResumeKeySecurely } from '@/lib/crypto/secure-key-storage';
import { exportKeyToBase64 } from '@/lib/crypto/encryption';
import { useToast } from '@/components/ToastContainer';
import { demoResumeContent } from '@/lib/demo-resumes';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';

// Helper function to render template preview
function TemplatePreview({
  theme,
  colorScheme,
  content,
  isLoading
}: {
  theme: ResumeTheme;
  colorScheme?: string | null;
  content?: ResumeContent | null;
  isLoading?: boolean;
}) {
  // Use real content if available, otherwise fall back to demo content
  const contentToRender = content || demoResumeContent;
  // Convert null to undefined for template props
  const colorSchemeValue = colorScheme ?? undefined;

  const renderTemplate = () => {
    switch (theme) {
      case 'professional':
        return <ProfessionalTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'modern':
        return <ModernTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'minimal':
        return <MinimalTemplate content={contentToRender} />;
      case 'creative':
        return <CreativeTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'executive':
        return <ExecutiveTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'technical':
        return <TechnicalTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'compact':
        return <CompactTemplate content={contentToRender} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'corporate':
        return <CorporateTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'consulting':
        return <ConsultingTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'academic':
        return <AcademicTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'classicats':
        return <ClassicATSTemplate content={contentToRender} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={contentToRender} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={contentToRender} />;
      case 'googleswe':
        return <FAANGSWETemplate content={contentToRender} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={contentToRender} />;
      case 'hybridats':
        return <HybridATSTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'metrics':
        return <MetricsTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
      case 'simpleats':
        return <SimpleATSTemplate content={contentToRender} />;
      default:
        return <ProfessionalTemplate content={contentToRender} colorScheme={colorSchemeValue} />;
    }
  };

  return (
    <div className="w-full h-full overflow-hidden bg-white relative">
      <div className="origin-top-left" style={{ transform: 'scale(0.35)', width: '286%' }}>
        {renderTemplate()}
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-3 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Loading preview...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [includeArchived, setIncludeArchived] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [expandedResumeId, setExpandedResumeId] = useState<string | null>(null);
  const [shareLinks, setShareLinks] = useState<Record<string, ShareLink[]>>({});
  const [loadingShareLinks, setLoadingShareLinks] = useState<Record<string, boolean>>({});
  const [updatingResumeId, setUpdatingResumeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showAliasInput, setShowAliasInput] = useState<string | null>(null);
  const [aliasValue, setAliasValue] = useState<string>('');
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [editAliasValue, setEditAliasValue] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);
  const [addedCount, setAddedCount] = useState(0);

  // Lazy loading state for resume content
  const [decryptedContent, setDecryptedContent] = useState<Record<string, ResumeContent>>({});
  const [loadingContent, setLoadingContent] = useState<Record<string, boolean>>({});
  const observerRef = useRef<IntersectionObserver | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const deleteTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { fetchEncryptedResumes, fetchEncryptedResume, hasKey, toggleShareable, createEncryptedResume } = useEncryptedResumes();
  const { userPassword } = useEncryption();
  const { showToast } = useToast();

  const themes: { value: ResumeTheme; label: string }[] = [
    { value: 'professional', label: 'Professional' },
    { value: 'modern', label: 'Modern' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'creative', label: 'Creative' },
    { value: 'executive', label: 'Executive' },
    { value: 'technical', label: 'Technical' },
    { value: 'compact', label: 'Compact' },
    { value: 'cyberpunk', label: 'Cyberpunk' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'academic', label: 'Academic' },
    { value: 'classicats', label: 'Classic ATS' },
    { value: 'sidebarpro', label: 'Sidebar Pro' },
    { value: 'amazonlp', label: 'Leadership Focused' },
    { value: 'googleswe', label: 'FAANG SWE' },
    { value: 'atsoptimized', label: 'ATS Optimized' },
    { value: 'hybridats', label: 'Hybrid ATS' },
    { value: 'metrics', label: 'Metrics Focused' },
    { value: 'simpleats', label: 'Simple ATS' },
  ];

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

  // Fetch and decrypt resume content for a specific resume
  const fetchResumeContent = useCallback(async (resumeId: string) => {
    // Skip if already loaded or currently loading
    if (decryptedContent[resumeId] || loadingContent[resumeId]) {
      return;
    }

    try {
      setLoadingContent(prev => ({ ...prev, [resumeId]: true }));
      const resume = await fetchEncryptedResume(resumeId);
      setDecryptedContent(prev => ({ ...prev, [resumeId]: resume.content as ResumeContent }));
    } catch (error) {
      console.error('Error fetching resume content:', error);
      // Don't show toast for content loading errors - just fall back to demo content
    } finally {
      setLoadingContent(prev => ({ ...prev, [resumeId]: false }));
    }
  }, [decryptedContent, loadingContent, fetchEncryptedResume]);

  // Set up Intersection Observer for lazy loading
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const resumeId = entry.target.getAttribute('data-resume-id');
            if (resumeId) {
              fetchResumeContent(resumeId);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '50px', // Start loading 50px before the card enters viewport
        threshold: 0.1,
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [fetchResumeContent]);

  // Observe cards when they're mounted
  useEffect(() => {
    const observer = observerRef.current;
    if (!observer) return;

    Object.values(cardRefs.current).forEach((card) => {
      if (card) {
        observer.observe(card);
      }
    });

    return () => {
      Object.values(cardRefs.current).forEach((card) => {
        if (card) {
          observer.unobserve(card);
        }
      });
    };
  }, [resumes]);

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

        // Copy the share URL to clipboard
        const resume = resumes.find(r => r.id === resumeId);
        if (resume && userPassword) {
          const cryptoKey = await getResumeKeySecurely(resumeId, userPassword);
          if (cryptoKey) {
            const key = await exportKeyToBase64(cryptoKey);
            const shareUrl = `${window.location.origin}/r/${newLink.token}#${key}`;
            await navigator.clipboard.writeText(shareUrl);
            showToast('Share link created and copied to clipboard!', 'success');
          }
        }

        // Reset alias input
        setShowAliasInput(null);
        setAliasValue('');
      } else {
        const error = await response.json();
        showToast(error.error || 'Failed to create share link', 'error');
      }
    } catch (error) {
      console.error('Error creating share link:', error);
      showToast('Failed to create share link', 'error');
    }
  };

  const handleCreateShareLink = (resumeId: string) => {
    if (showAliasInput === resumeId) {
      // Submit with alias
      createShareLink(resumeId, undefined, aliasValue || undefined);
    } else {
      // Show alias input
      setShowAliasInput(resumeId);
      setAliasValue('');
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
        setEditingLinkId(null);
        setEditAliasValue('');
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

  const copyShareLink = async (token: string, resumeId: string) => {
    if (!userPassword) {
      showToast('User password not available', 'error');
      return;
    }

    try {
      const cryptoKey = await getResumeKeySecurely(resumeId, userPassword);
      if (cryptoKey) {
        const key = await exportKeyToBase64(cryptoKey);
        const shareUrl = `${window.location.origin}/r/${token}#${key}`;
        await navigator.clipboard.writeText(shareUrl);
        setCopiedToken(token);
        setTimeout(() => setCopiedToken(null), 2000);
        showToast('Link copied to clipboard!', 'success');
      } else {
        showToast('Encryption key not found', 'error');
      }
    } catch (error) {
      console.error('Error copying share link:', error);
      showToast('Failed to copy link', 'error');
    }
  };

  const handleAddDemoResumes = async () => {
    if (!hasKey) {
      showToast('Encryption key not found. Please set up encryption first.', 'error');
      return;
    }

    setIsAdding(true);
    setAddedCount(0);

    try {
      // Add the demo template with all theme variants
      for (let i = 0; i < themes.length; i++) {
        const theme = themes[i];
        const title = `Demo Resume - ${theme.label}`;
        try {
          await createEncryptedResume(title, demoResumeContent, theme.value, false);
          setAddedCount(i + 1);
          showToast(`Added: ${title}`, 'success');
        } catch (error) {
          console.error(`Failed to add ${title}:`, error);
          showToast(`Failed to add: ${title}`, 'error');
        }
      }

      showToast(`Successfully added ${themes.length} demo resumes!`, 'success');
      // Refresh the resumes list
      await fetchResumes();
    } catch (error) {
      console.error('Error adding demo resumes:', error);
      showToast('Failed to add demo resumes', 'error');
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

  const toggleExpandResume = async (resumeId: string) => {
    if (expandedResumeId === resumeId) {
      setExpandedResumeId(null);
    } else {
      setExpandedResumeId(resumeId);
      // Fetch share links if not already loaded
      if (!shareLinks[resumeId]) {
        await fetchShareLinks(resumeId);
      }
    }
  };

  const handlePreview = async (resume: ResumeListItem) => {
    if (resume.is_shareable && userPassword) {
      // For shareable resumes, include the encryption key in the URL
      try {
        const cryptoKey = await getResumeKeySecurely(resume.id, userPassword);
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section with Stats */}
      <div className="flex flex-col space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Your Resumes
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage and create your professional resumes with end-to-end encryption
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/demo?from=dashboard"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Demo
            </Link>
            <Link
              href="/dashboard/resumes/import"
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Import PDF
            </Link>
            <Link
              href="/dashboard/resumes/new"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create New
            </Link>
            {process.env.NODE_ENV === 'development' && (
              <button
                onClick={handleAddDemoResumes}
                disabled={isAdding}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
              >
                {isAdding ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding {addedCount}/{themes.length}...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Demo Resumes
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Resumes</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">{resumes.length}</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</p>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                  {resumes.reduce((sum, r) => sum + (r.view_count || 0), 0)}
                </p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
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

      {resumes.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 shadow-lg">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">No resumes yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Get started by creating your first professional resume</p>
            </div>
            <Link
              href="/dashboard/resumes/new"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Your First Resume
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              ref={(el) => { cardRefs.current[resume.id] = el; }}
              data-resume-id={resume.id}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col ${
                updatingResumeId === resume.id ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {/* Template Preview */}
              <div className="relative h-48 bg-gray-100 dark:bg-gray-900 overflow-hidden border-b border-gray-200 dark:border-gray-700 cursor-pointer group"
                onClick={() => handlePreview(resume)}
                title="Click to preview full resume"
              >
                <TemplatePreview
                  theme={resume.theme}
                  colorScheme={resume.color_scheme}
                  content={decryptedContent[resume.id]}
                  isLoading={loadingContent[resume.id]}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                    <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>

                {/* View count badge */}
                {resume.view_count > 0 && (
                  <div className="absolute top-2 right-2 bg-purple-600 dark:bg-purple-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-md z-10">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {resume.view_count}
                  </div>
                )}
              </div>

              {/* Resume Info */}
              <div className="p-4 flex-1 flex flex-col">
                {/* Title and expand button */}
                <div className="flex items-start gap-2 mb-3">
                  {resume.is_shareable && (
                    <button
                      onClick={() => toggleExpandResume(resume.id)}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mt-0.5"
                      title="Toggle share links"
                    >
                      {expandedResumeId === resume.id ? '▼' : '▶'}
                    </button>
                  )}
                  <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex-1 line-clamp-2">
                    {resume.title}
                  </h3>
                </div>

                {/* Theme selector */}
                <div className="mb-3">
                  <label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Theme</label>
                  <select
                    value={resume.theme}
                    onChange={(e) => updateTheme(resume.id, e.target.value as ResumeTheme)}
                    className="w-full text-xs border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="professional">Professional</option>
                    <option value="modern">Modern</option>
                    <option value="minimal">Minimal</option>
                    <option value="creative">Creative</option>
                    <option value="executive">Executive</option>
                    <option value="technical">Technical</option>
                    <option value="compact">Compact</option>
                    <option value="cyberpunk">Cyberpunk</option>
                    <option value="corporate">Corporate</option>
                    <option value="consulting">Consulting</option>
                    <option value="academic">Academic</option>
                    <option value="classicats">Classic ATS</option>
                    <option value="sidebarpro">Sidebar Pro</option>
                    <option value="amazonlp">Leadership Focused</option>
                    <option value="googleswe">FAANG SWE</option>
                    <option value="atsoptimized">ATS Optimized</option>
                    <option value="hybridats">Hybrid ATS</option>
                    <option value="metrics">Metrics Focused</option>
                    <option value="simpleats">Simple ATS</option>
                  </select>
                </div>

                {/* Metadata */}
                <div className="space-y-2 mb-3 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between">
                    <span>Created:</span>
                    <span>{new Date(resume.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Updated:</span>
                    <span>{new Date(resume.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Status badges */}
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      resume.is_archived
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                        : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300'
                    }`}
                  >
                    {resume.is_archived ? 'Archived' : 'Active'}
                  </span>
                  <button
                    onClick={() => handleToggleShareable(resume.id, resume.is_shareable || false)}
                    disabled={updatingResumeId === resume.id}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      resume.is_shareable
                        ? 'bg-blue-600 dark:bg-blue-500'
                        : 'bg-gray-300 dark:bg-gray-600'
                    } ${updatingResumeId === resume.id ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    title={resume.is_shareable ? 'Make non-shareable' : 'Make shareable'}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        resume.is_shareable ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {resume.is_shareable ? 'Shareable' : 'Private'}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-5 gap-1 mt-auto">
                  {/* Preview */}
                  <button
                    onClick={() => handlePreview(resume)}
                    className="p-2 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded transition-colors"
                    title="Preview resume"
                  >
                    <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>

                  {/* Edit */}
                  <Link
                    href={`/dashboard/resumes/${resume.id}/edit`}
                    className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded transition-colors"
                    title="Edit resume"
                  >
                    <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </Link>

                  {/* Duplicate */}
                  <button
                    onClick={() => duplicateResume(resume.id, resume.title)}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                    title="Duplicate resume"
                  >
                    <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>

                  {/* Archive */}
                  <button
                    onClick={() => archiveResume(resume.id, resume.is_archived)}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                    title={resume.is_archived ? 'Unarchive resume' : 'Archive resume'}
                  >
                    <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDeleteClick(resume.id)}
                    className={`p-2 rounded transition-all ${
                      confirmDeleteId === resume.id
                        ? 'bg-orange-500 dark:bg-orange-600 text-white hover:bg-orange-600 dark:hover:bg-orange-700'
                        : 'text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30'
                    }`}
                    title={confirmDeleteId === resume.id ? 'Click again to confirm delete' : 'Delete resume'}
                  >
                    {confirmDeleteId === resume.id ? (
                      <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Expandable share links section */}
              {expandedResumeId === resume.id && resume.is_shareable && (
                <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        Share Links
                      </h4>
                      <div className="flex items-center gap-2">
                        {showAliasInput === resume.id && (
                          <>
                            <input
                              type="text"
                              value={aliasValue}
                              onChange={(e) => setAliasValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleCreateShareLink(resume.id);
                                } else if (e.key === 'Escape') {
                                  setShowAliasInput(null);
                                  setAliasValue('');
                                }
                              }}
                              placeholder="custom-alias (optional)"
                              className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              autoFocus
                            />
                            <button
                              onClick={() => {
                                setShowAliasInput(null);
                                setAliasValue('');
                              }}
                              className="px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                              title="Cancel"
                            >
                              ✕
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleCreateShareLink(resume.id)}
                          className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-md whitespace-nowrap"
                        >
                          {showAliasInput === resume.id ? 'Create' : '+ New Link'}
                        </button>
                      </div>
                    </div>

                    {loadingShareLinks[resume.id] ? (
                      <div className="text-sm text-gray-600 dark:text-gray-400">Loading...</div>
                    ) : shareLinks[resume.id]?.length > 0 ? (
                      <div className="space-y-2">
                        {shareLinks[resume.id].map((link) => (
                          <div
                            key={link.id}
                            className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700"
                          >
                            {editingLinkId === link.id ? (
                              // Edit mode
                              <div className="flex-1 flex items-center gap-2">
                                <input
                                  type="text"
                                  value={editAliasValue}
                                  onChange={(e) => setEditAliasValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      updateShareLink(link.id, resume.id, editAliasValue);
                                    } else if (e.key === 'Escape') {
                                      setEditingLinkId(null);
                                      setEditAliasValue('');
                                    }
                                  }}
                                  placeholder="Enter new alias"
                                  className="flex-1 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  autoFocus
                                />
                                <button
                                  onClick={() => updateShareLink(link.id, resume.id, editAliasValue)}
                                  className="px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded-md"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingLinkId(null);
                                    setEditAliasValue('');
                                  }}
                                  className="px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              // View mode
                              <>
                                <button
                                  onClick={() => copyShareLink(link.token, resume.id)}
                                  className="flex-1 text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-2 -m-2 transition-colors"
                                  title="Click to copy link"
                                >
                                  <div className="flex items-center gap-2">
                                    {link.label && (
                                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                        {link.label}
                                      </span>
                                    )}
                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                      Created {new Date(link.created_at).toLocaleDateString()}
                                    </span>
                                    {copiedToken === link.token && (
                                      <span className="text-xs text-green-600 dark:text-green-400">
                                        ✓ Copied
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-blue-600 dark:text-blue-400 font-mono mt-1 hover:text-blue-800 dark:hover:text-blue-300">
                                    {window.location.origin}/r/{link.token}#...
                                  </div>
                                </button>
                                <div className="flex items-center gap-2 ml-2">
                                  <button
                                    onClick={() => {
                                      setEditingLinkId(link.id);
                                      setEditAliasValue(link.token);
                                    }}
                                    className="px-2 py-1 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
                                    title="Edit alias"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => deleteShareLink(link.id, resume.id)}
                                    className="px-2 py-1 text-xs text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        No share links yet. Click "New Link" to create one.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

