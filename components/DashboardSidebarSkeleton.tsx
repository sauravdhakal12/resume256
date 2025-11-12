/**
 * Loading skeleton for DashboardSidebar
 * Displays while the sidebar is loading
 */
export default function DashboardSidebarSkeleton() {
  return (
    <aside className="w-64 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-800/30 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col min-h-screen relative overflow-hidden">
      {/* Subtle gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 opacity-60"></div>

      {/* Navigation Items - Start from top */}
      <nav className="flex-1 pt-6 px-4 space-y-1.5 overflow-y-auto">
        {/* Skeleton nav items */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex items-center px-4 py-3 rounded-xl animate-pulse"
          >
            {/* Icon skeleton */}
            <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded mr-3.5 flex-shrink-0"></div>
            {/* Text skeleton */}
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
            </div>
          </div>
        ))}
      </nav>

      {/* User Menu Section - Bottom */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-3">
        {/* User info skeleton */}
        <div className="flex items-center space-x-3 px-3 py-2 rounded-lg animate-pulse">
          <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
            <div className="h-2 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

