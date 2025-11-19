'use client';

import React, { useState, useEffect } from 'react';
import { ShareLink } from '@/lib/types';
import { copyToClipboard } from '@/lib/utils/clipboard';
import { useToast } from '@/components/common/ToastContainer';
import Loading from '@/components/common/Loading';

interface ShareLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  resumeTitle: string;
  shareLinks: ShareLink[];
  loadingShareLinks: boolean;
  onCreateLink: (resumeId: string, alias?: string) => Promise<void>;
  onUpdateLink: (linkId: string, resumeId: string, newAlias: string) => Promise<void>;
  onDeleteLink: (linkId: string, resumeId: string) => Promise<void>;
  onGetFullUrl: (token: string, resumeId: string) => Promise<string | null>;
}

export default function ShareLinksModal({
  isOpen,
  onClose,
  resumeId,
  resumeTitle,
  shareLinks,
  loadingShareLinks,
  onCreateLink,
  onUpdateLink,
  onDeleteLink,
  onGetFullUrl,
}: ShareLinksModalProps) {
  const { showToast } = useToast();
  const [showAliasInput, setShowAliasInput] = useState(false);
  const [aliasValue, setAliasValue] = useState('');
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [editAliasValue, setEditAliasValue] = useState('');
  const [fullUrls, setFullUrls] = useState<Record<string, string>>({});
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Reset state when modal closes - intentional cleanup side effect
  useEffect(() => {
    if (!isOpen) {
      // Batch all state resets together on modal close
      setShowAliasInput(false);
      setAliasValue('');
      setEditingLinkId(null);
      setEditAliasValue('');
      setFullUrls({});
      setCopiedToken(null);
    }
  }, [isOpen]);

  // Load full URLs when share links change
  useEffect(() => {
    const loadFullUrls = async () => {
      const urls: Record<string, string> = {};
      for (const link of shareLinks) {
        const fullUrl = await onGetFullUrl(link.token, resumeId);
        if (fullUrl) {
          urls[link.token] = fullUrl;
        }
      }
      setFullUrls(urls);
    };

    if (isOpen && shareLinks.length > 0) {
      loadFullUrls();
    }
  }, [isOpen, shareLinks, resumeId, onGetFullUrl]);

  const handleCreateLink = async () => {
    if (showAliasInput) {
      await onCreateLink(resumeId, aliasValue || undefined);
      setShowAliasInput(false);
      setAliasValue('');
    } else {
      setShowAliasInput(true);
    }
  };

  const handleUpdateLink = async (linkId: string) => {
    await onUpdateLink(linkId, resumeId, editAliasValue);
    setEditingLinkId(null);
    setEditAliasValue('');
  };

  const handleCancelEdit = () => {
    setEditingLinkId(null);
    setEditAliasValue('');
  };

  const handleCancelAliasInput = () => {
    setShowAliasInput(false);
    setAliasValue('');
  };

  const handleCopyLink = (token: string) => {
    const shareUrl = fullUrls[token];

    if (!shareUrl) {
      showToast('Share link is still loading, please try again', 'error');
      return;
    }

    // Use reliable copy method (works in production without clipboard permissions)
    // This is synchronous and happens within the user gesture context
    const successful = copyToClipboard(shareUrl);

    if (successful) {
      setCopiedToken(token);
      setTimeout(() => setCopiedToken(null), 2000);
    } else {
      showToast('Failed to copy link', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Share Links
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {resumeTitle}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              title="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Create new link section */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                {showAliasInput && (
                  <>
                    <input
                      type="text"
                      value={aliasValue}
                      onChange={(e) => setAliasValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleCreateLink();
                        } else if (e.key === 'Escape') {
                          handleCancelAliasInput();
                        }
                      }}
                      placeholder="custom-alias (optional)"
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                    <button
                      onClick={handleCancelAliasInput}
                      className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                      title="Cancel"
                    >
                      Cancel
                    </button>
                  </>
                )}
                <button
                  onClick={handleCreateLink}
                  className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg whitespace-nowrap transition-colors font-medium"
                >
                  {showAliasInput ? 'Create Link' : '+ New Link'}
                </button>
              </div>
            </div>

            {/* Share links list */}
            {loadingShareLinks ? (
              <div className="flex items-center justify-center py-12">
                <Loading size="md" />
              </div>
            ) : shareLinks.length > 0 ? (
              <div className="space-y-3">
                {shareLinks.map((link) => (
                  <div
                    key={link.id}
                    className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    {editingLinkId === link.id ? (
                      // Edit mode
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editAliasValue}
                          onChange={(e) => setEditAliasValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleUpdateLink(link.id);
                            } else if (e.key === 'Escape') {
                              handleCancelEdit();
                            }
                          }}
                          placeholder="Enter new alias"
                          className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          autoFocus
                        />
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateLink(link.id)}
                            className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // View mode
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            {link.label && (
                              <div className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                                {link.label}
                              </div>
                            )}
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Created {new Date(link.created_at).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setEditingLinkId(link.id);
                                setEditAliasValue(link.token);
                              }}
                              className="px-3 py-1.5 text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                              title="Edit alias"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => onDeleteLink(link.id, resumeId)}
                              className="px-3 py-1.5 text-xs text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                              title="Delete link"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        {/* Link display with actions */}
                        <div className="space-y-2">
                          {/* URL display */}
                          <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Share Link:</div>
                            <div className="text-sm text-blue-600 dark:text-blue-400 font-mono break-all">
                              {fullUrls[link.token] || `${window.location.origin}/r/${link.token}#...`}
                            </div>
                          </div>

                          {/* Action buttons */}
                          <div className="flex gap-2">
                            <button
                              onClick={async () => {
                                const fullUrl = await onGetFullUrl(link.token, resumeId);
                                if (fullUrl) {
                                  window.open(fullUrl, '_blank');
                                }
                              }}
                              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                              title="Open link in new tab"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                              Open
                            </button>

                            <button
                              onClick={() => handleCopyLink(link.token)}
                              className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                              title="Copy link to clipboard"
                            >
                              {copiedToken === link.token ? (
                                <>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                  </svg>
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  No share links yet. Create your first link to share this resume.
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Share links include an encryption key in the URL, allowing anyone with the link to view your resume securely.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={onClose}
              className="w-full px-4 py-2 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-lg transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

