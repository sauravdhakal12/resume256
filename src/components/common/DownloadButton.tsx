'use client';

interface DownloadButtonProps {
  onClick: () => void;
  disabled?: boolean;
  downloading?: boolean;
  label?: string;
}

/**
 * Reusable floating download button with loading state
 * Used in resume viewer and demo pages
 */
export default function DownloadButton({
  onClick,
  disabled = false,
  downloading = false,
  label = 'Download PDF',
}: DownloadButtonProps) {
  const ariaLabel = downloading ? 'Generating PDF...' : label;
  const tooltipText = downloading ? 'Generating PDF...' : label;

  return (
    <button
      onClick={onClick}
      disabled={disabled || downloading}
      className="group relative bg-brand-primary hover:bg-brand-primary-hover text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      aria-label={ariaLabel}
    >
      {downloading ? (
        <svg
          className="w-5 h-5 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      )}
      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-surface text-foreground text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {tooltipText}
      </span>
    </button>
  );
}

