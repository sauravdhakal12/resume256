import Link from 'next/link';
import { ResumeListItem, ResumeTheme, ResumeContent } from '@/lib/types';
import TemplatePreview from './TemplatePreview';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';

interface ResumeCardProps {
  resume: ResumeListItem;
  isUpdating: boolean;
  isConfirmDelete: boolean;
  onPreview: (resume: ResumeListItem) => void;
  onShare: (id: string) => void;
  onDuplicate: (id: string, title: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
  onThemeChange: (id: string, theme: ResumeTheme) => void;
}

/**
 * Premium resume card with glassmorphism and elegant interactions
 */
export default function ResumeCard({
  resume,
  isUpdating,
  isConfirmDelete,
  onPreview,
  onShare,
  onDuplicate,
  onArchive,
  onDelete,
  onThemeChange,
}: ResumeCardProps) {
  return (
    <div
      className={`group/card relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col hover:scale-[1.02] hover:-translate-y-1 ${
        isUpdating ? 'opacity-50' : 'opacity-100'
      }`}
    >
      {/* Subtle gradient overlay on card */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Template Preview */}
      <div
        className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden border-b border-gray-200/50 dark:border-gray-700/50 cursor-pointer group"
        onClick={() => onPreview(resume)}
        title="Click to preview full resume"
      >
        <TemplatePreview
          theme={resume.theme}
          colorScheme={resume.color_scheme}
          content={resume.content as unknown as ResumeContent}
        />

        {/* Premium hover overlay with glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
          <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700/50">
            <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>

        {/* Premium view count badge */}
        {resume.view_count > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-500 dark:to-pink-500 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-sm z-10 border border-white/20">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="font-semibold">{resume.view_count}</span>
          </div>
        )}
      </div>

      {/* Resume Info */}
      <div className="relative p-5 flex-1 flex flex-col">
        {/* Title with gradient on hover */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 line-clamp-2 group-hover/card:bg-gradient-to-r group-hover/card:from-blue-600 group-hover/card:to-purple-600 group-hover/card:bg-clip-text group-hover/card:text-transparent transition-all duration-300">
          {resume.title}
        </h3>

        {/* Premium theme selector */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block uppercase tracking-wider">Template</label>
          <select
            value={resume.theme}
            onChange={(e) => onThemeChange(resume.id, e.target.value as ResumeTheme)}
            className="w-full text-sm border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2.5 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 cursor-pointer font-medium"
          >
            {TEMPLATE_METADATA.map((template) => (
              <option key={template.value} value={template.value}>
                {template.label}
              </option>
            ))}
          </select>
        </div>

        {/* Premium status badge */}
        {resume.is_archived && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              Archived
            </span>
          </div>
        )}

        {/* Premium action buttons with glassmorphism */}
        <div className="grid grid-cols-6 gap-2 mt-auto pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
          {/* Preview */}
          <button
            onClick={() => onPreview(resume)}
            className="group/btn p-2.5 text-purple-600 dark:text-purple-400 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/30 dark:hover:to-pink-900/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
            title="Preview resume"
          >
            <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>

          {/* Edit */}
          <Link
            href={`/dashboard/resumes/${resume.id}/edit`}
            className="group/btn p-2.5 text-indigo-600 dark:text-indigo-400 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-blue-50 dark:hover:from-indigo-900/30 dark:hover:to-blue-900/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg flex items-center justify-center"
            title="Edit resume"
          >
            <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Link>

          {/* Share */}
          <button
            onClick={() => onShare(resume.id)}
            className="group/btn p-2.5 text-blue-600 dark:text-blue-400 hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 dark:hover:from-blue-900/30 dark:hover:to-cyan-900/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
            title="Manage share links"
          >
            <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>

          {/* Duplicate */}
          <button
            onClick={() => onDuplicate(resume.id, resume.title)}
            className="group/btn p-2.5 text-gray-600 dark:text-gray-400 hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-600 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
            title="Duplicate resume"
          >
            <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>

          {/* Archive */}
          <button
            onClick={() => onArchive(resume.id, resume.is_archived)}
            className="group/btn p-2.5 text-gray-600 dark:text-gray-400 hover:bg-gradient-to-br hover:from-amber-50 hover:to-yellow-50 dark:hover:from-amber-900/30 dark:hover:to-yellow-900/30 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
            title={resume.is_archived ? 'Unarchive resume' : 'Archive resume'}
          >
            <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(resume.id)}
            className={`group/btn p-2.5 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg ${
              isConfirmDelete
                ? 'bg-gradient-to-r from-orange-500 to-red-500 dark:from-orange-600 dark:to-red-600 text-white hover:from-orange-600 hover:to-red-600'
                : 'text-red-600 dark:text-red-400 hover:bg-gradient-to-br hover:from-red-50 hover:to-orange-50 dark:hover:from-red-900/30 dark:hover:to-orange-900/30'
            }`}
            title={isConfirmDelete ? 'Click again to confirm delete' : 'Delete resume'}
          >
            {isConfirmDelete ? (
              <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 mx-auto group-hover/btn:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

