'use client';

import { useDashboardState } from '@/lib/contexts/dashboard-state-context';

/**
 * Loading skeleton for DashboardSidebar
 * Displays while the sidebar is loading
 */
export default function DashboardSidebarSkeleton() {
  const { state } = useDashboardState();
  const isCollapsed = state.sidebarCollapsed;

  return (
    <aside className={`
      ${isCollapsed ? 'w-20' : 'w-64'}
      bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-800/30 dark:to-gray-900
      border-r border-gray-200 dark:border-gray-700 flex flex-col min-h-screen relative overflow-hidden
      transition-[width] duration-300 ease-in-out
    `}>
      {/* Subtle gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 opacity-60 transition-opacity duration-300"></div>

      {/* Logo skeleton */}
      <div className="flex-shrink-0 px-4 pt-6 pb-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className={`flex items-center transition-all duration-300 ${isCollapsed ? 'flex-col gap-3' : 'justify-between gap-2'}`}>
          <div className={`${isCollapsed ? 'w-10 h-10' : 'w-14 h-14'} bg-gray-300 dark:bg-gray-600 rounded-2xl animate-pulse transition-all duration-300`}></div>
          <div className={`
            flex-1 h-6 bg-gray-300 dark:bg-gray-600 rounded animate-pulse ml-3 transition-all duration-300
            ${isCollapsed
              ? 'opacity-0 max-w-0 pointer-events-none'
              : 'opacity-100 max-w-[200px] delay-150'
            }
          `}></div>
          <div className="w-9 h-9 bg-gray-300 dark:bg-gray-600 rounded-lg animate-pulse transition-all duration-300"></div>
        </div>
      </div>

      {/* Navigation Items - Start from top */}
      <nav className="flex-1 pt-6 px-4 space-y-1.5 overflow-y-auto">
        {/* Skeleton nav items */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl animate-pulse transition-all duration-300`}
          >
            {/* Icon skeleton */}
            <div className={`w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded flex-shrink-0 transition-all duration-300 ${isCollapsed ? '' : 'mr-3.5'}`}></div>
            {/* Text skeleton with smooth transition */}
            <div className={`
              flex-1 transition-all duration-300
              ${isCollapsed
                ? 'opacity-0 max-w-0 pointer-events-none'
                : 'opacity-100 max-w-[200px] delay-150'
              }
            `}>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
            </div>
          </div>
        ))}
      </nav>

      {/* User Menu Section - Bottom */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-3">
        {/* User info skeleton */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-3 py-2 rounded-lg animate-pulse transition-all duration-300`}>
          <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex-shrink-0 transition-all duration-300"></div>
          <div className={`
            flex-1 space-y-2 transition-all duration-300
            ${isCollapsed
              ? 'opacity-0 max-w-0 pointer-events-none'
              : 'opacity-100 max-w-[200px] delay-150'
            }
          `}>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
            <div className="h-2 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

