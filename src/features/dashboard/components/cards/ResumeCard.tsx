import React from 'react';
import Loading from '@/components/ui/loaders/Loading';
import Link from 'next/link';
import { ResumeListItem, ResumeContent } from '@/lib/types';
import TemplatePreview from '@/features/resume/components/templates/components/TemplatePreview';

interface ResumeCardProps {
  resume: ResumeListItem;
  isUpdating: boolean;
  isConfirmDelete: boolean;
  onPreview: (resume: ResumeListItem) => void;
  onShare: (id: string) => void;
  onDuplicate: (id: string, title: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
  onExport: (id: string) => void;
}

/**
 * Premium resume card with glassmorphism and elegant interactions
 * Memoized to prevent unnecessary re-renders
 */
function ResumeCard({
  resume,
  isUpdating,
  isConfirmDelete,
  onPreview,
  onShare,
  onDuplicate,
  onArchive,
  onDelete,
  onExport,
}: ResumeCardProps) {
  return (
    <div
      className={`group/card relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col hover:scale-[1.02] hover:-translate-y-1 ${
        isUpdating ? 'opacity-50' : 'opacity-100'
      }`}
    >
      {/* Loader overlay when updating */}
      {isUpdating && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-xl">
          <Loading size="md" />
        </div>
      )}
      
      {/* Subtle gradient overlay on card */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-brand-accent/5 to-brand-secondary/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Template Preview */}
      <div
        className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden border-b border-gray-200/50 dark:border-gray-700/50 cursor-pointer group"
        onClick={() => onPreview(resume)}
        title="Click to preview full resume"
      >
        <TemplatePreview
          theme={resume.theme}
          colorScheme={resume.color_scheme}
          animationEnabled={resume.animation_enabled ?? true}
          content={resume.content as unknown as ResumeContent}
        />

        {/* Export JSON button - shown on hover at top-left */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onExport(resume.id);
          }}
          className="absolute top-3 left-3 bg-gradient-to-r from-info to-brand-accent text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-sm z-10 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-105"
          title="Export as JSON"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span className="font-medium">JSON</span>
        </button>

        {/* Premium hover overlay with glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
          <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <svg className="w-8 h-8 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>

        {/* Premium view count badge */}
        {resume.view_count > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-brand-accent to-brand-secondary text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-sm z-10 border border-white/20">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="font-bold">{resume.view_count}</span>
          </div>
        )}
      </div>

      {/* Resume Info */}
      <div className="relative p-5 flex-1 flex flex-col">
        {/* Title with gradient on hover */}
        <h3
          className="text-base font-bold text-foreground line-clamp-1 group-hover/card:bg-gradient-to-r group-hover/card:from-brand-primary group-hover/card:to-brand-accent group-hover/card:bg-clip-text group-hover/card:text-transparent transition-all duration-300"
          title={resume.title}
        >
          {resume.title}
        </h3>

        {/* Premium action buttons with glassmorphism */}
        <div className="grid grid-cols-5 gap-2 mt-auto pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
          {/* Edit */}
          <Link
            href={`/dashboard/resumes/${resume.id}/edit`}
            className="group/btn p-2.5 text-brand-accent hover:bg-gradient-to-br hover:from-brand-accent-bg hover:to-brand-primary-bg dark:hover:from-brand-accent-bg-dark/30 dark:hover:to-brand-primary-bg-dark/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center"
            title="Edit resume"
          >
            <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Link>

          {/* Share */}
          <button
            onClick={() => onShare(resume.id)}
            className="group/btn p-2.5 text-brand-primary hover:bg-gradient-to-br hover:from-brand-primary-bg hover:to-brand-secondary-bg dark:hover:from-brand-primary-bg-dark/30 dark:hover:to-brand-secondary-bg-dark/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center"
            title="Manage share links"
          >
            <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>

          {/* Duplicate */}
          <button
            onClick={() => onDuplicate(resume.id, resume.title)}
            className="group/btn p-2.5 text-success hover:bg-gradient-to-br hover:from-success-bg hover:to-success-bg dark:hover:from-success-bg/20 dark:hover:to-success-bg/20 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center"
            title="Create a copy of this resume"
          >
            <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
            </svg>
          </button>

          {/* Archive */}
          <button
            onClick={() => onArchive(resume.id, resume.is_archived)}
            className="group/btn p-2.5 text-muted hover:bg-gradient-to-br hover:from-warning-bg hover:to-warning-bg dark:hover:from-warning-bg/30 dark:hover:to-warning-bg/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center"
            title={resume.is_archived ? 'Unarchive resume' : 'Archive resume'}
          >
            <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(resume.id)}
            className={`group/btn p-2.5 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center ${
              isConfirmDelete
                ? 'bg-gradient-to-r from-warning to-danger text-white hover:from-warning-hover hover:to-danger-hover'
                : 'text-danger hover:bg-gradient-to-br hover:from-danger-bg hover:to-warning-bg dark:hover:from-danger-bg/30 dark:hover:to-warning-bg/30'
            }`}
            title={isConfirmDelete ? 'Click again to confirm delete' : 'Delete resume'}
          >
            {isConfirmDelete ? (
              <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Memoize component to prevent unnecessary re-renders
// Using default shallow comparison to ensure content updates are detected
export default React.memo(ResumeCard);

