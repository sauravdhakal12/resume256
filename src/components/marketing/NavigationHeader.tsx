import Link from 'next/link';

interface NavigationHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  rightContent?: React.ReactNode;
}

/**
 * Reusable navigation header with gradient background, back button, and optional subtitle
 */
export default function NavigationHeader({
  title,
  subtitle,
  backHref = '/',
  rightContent,
}: NavigationHeaderProps) {
  return (
    <div className="relative bg-gradient-to-r from-brand-primary via-brand-accent to-brand-accent-hover dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 px-6 py-6 border-b border-brand-accent-hover/50 dark:border-gray-700 shadow-xl overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href={backHref}
                className="inline-flex items-center justify-center w-8 h-8 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 dark:bg-white/5 dark:hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/30 dark:border-white/10 dark:hover:border-white/20"
                aria-label="Go back"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
              <h1 className="text-3xl font-bold text-white tracking-tight">{title}</h1>
            </div>
            {subtitle && (
              <p className="text-brand-primary/10 dark:text-gray-300 text-sm flex items-center gap-2">
                {subtitle}
              </p>
            )}
          </div>
          {rightContent && (
            <div className="hidden md:flex items-center gap-2">
              {rightContent}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

