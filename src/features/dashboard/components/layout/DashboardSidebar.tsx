'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { validateAllColorSchemes } from '@/features/resume/schemes/resume-colors';
import { ALL_TEMPLATES } from '@/features/resume/utils/template-registry';
import DashboardLogo from './DashboardLogo';
import { useDashboardState } from '@/features/dashboard/context/dashboard-state-context';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

interface NavItem {
  name: string;
  href: string;
  icon: React.ReactNode;
  description: string;
  badge?: string;
}

interface DashboardSidebarProps {
  user: {
    displayName: string | null;
    primaryEmail: string | null;
  };
  hasKey: boolean;
}

export default function DashboardSidebar({ user, hasKey }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { state, toggleSidebar } = useDashboardState();
  const isCollapsed = state.sidebarCollapsed;
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const devNavRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [optimisticActiveIndex, setOptimisticActiveIndex] = useState<number>(-1);
  const [optimisticDevPage, setOptimisticDevPage] = useState<string | null>(null);
  const prevPathnameRef = useRef<string | null>(pathname);

  // Calculate total color issues for debug badge
  const totalColorIssues = useMemo(() => {
    if (process.env.NODE_ENV !== 'development') return 0;
    let count = 0;
    ALL_TEMPLATES.forEach(template => {
      const validations = validateAllColorSchemes(template);
      const failedValidations = validations.filter(v => !v.isValid);
      count += failedValidations.length;
    });
    return count;
  }, []);

  const navItems: NavItem[] = useMemo(() => [
    {
      name: 'Resumes',
      href: '/dashboard',
      description: 'View and manage your resumes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      name: 'Create New',
      href: '/dashboard/resumes/new',
      description: 'Create a new resume',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    ...(isFeatureEnabled(Feature.PDF_IMPORT) ? [{
      name: 'Import PDF',
      href: '/dashboard/resumes/import',
      description: 'Import from existing PDF',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
    }] : []),
    {
      name: 'Import JSON',
      href: '/dashboard/resumes/import-json',
      description: 'Import from Resume256 JSON',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
      ),
    },
    {
      name: 'Security',
      href: '/dashboard/security',
      description: 'Encryption and account settings',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      name: 'Feedback',
      href: '/dashboard/feedback',
      description: 'Send feedback or report issues',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      ),
    },
  ], []);

  const isActive = useCallback((href: string) => {
    if (href === '/dashboard') {
      // Dashboard is active for home and edit pages (not for /new)
      return pathname === '/dashboard' || (pathname?.startsWith('/dashboard/resumes/') && pathname.includes('/edit'));
    }
    if (href === '/dashboard/resumes/new') {
      // New page is only active when exactly on that route
      return pathname === '/dashboard/resumes/new';
    }
    return pathname?.startsWith(href);
  }, [pathname]);

  // Clear optimistic state when pathname changes to a non-matching route
  // This handles programmatic navigation (e.g., from security page after deleting all resumes)
  useEffect(() => {
    // Only clear optimistic state if pathname has actually changed
    if (prevPathnameRef.current === pathname) {
      return;
    }

    const devPages = ['/dashboard/dev', '/dashboard/color-debug', '/dashboard/test-autofill', '/dashboard/ui-library'];

    // Check if optimistic dev page matches current pathname
    if (optimisticDevPage && !devPages.includes(pathname || '')) {
      setOptimisticDevPage(null);
    }

    // Check if optimistic main menu index matches current pathname
    if (optimisticActiveIndex >= 0) {
      const optimisticItem = navItems[optimisticActiveIndex];
      if (optimisticItem && !isActive(optimisticItem.href)) {
        setOptimisticActiveIndex(-1);
      }
    }

    // Update the ref to the current pathname
    prevPathnameRef.current = pathname;
  }, [pathname, optimisticActiveIndex, optimisticDevPage, navItems, isActive]);

  // Update indicator position - unified across both sections
  useEffect(() => {
    // Check if we're on a developer page
    const devPages = ['/dashboard/dev', '/dashboard/color-debug', '/dashboard/test-autofill', '/dashboard/ui-library'];
    const isOnDevPage = optimisticDevPage || devPages.some(page => pathname === page);

    let activeElement: HTMLAnchorElement | null = null;

    if (isOnDevPage) {
      // Developer section is active
      const activeDevIndex = optimisticDevPage
        ? devPages.indexOf(optimisticDevPage)
        : devPages.findIndex(page => pathname === page);

      if (activeDevIndex !== -1) {
        activeElement = devNavRefs.current[activeDevIndex];
      }
    } else {
      // Main menu is active
      const activeIndex = optimisticActiveIndex >= 0
        ? optimisticActiveIndex
        : navItems.findIndex(item => isActive(item.href));

      if (activeIndex !== -1) {
        activeElement = navRefs.current[activeIndex];
      }
    }

    if (activeElement && navContainerRef.current) {
      const containerRect = navContainerRef.current.getBoundingClientRect();
      const elementRect = activeElement.getBoundingClientRect();

      setIndicatorStyle({
        top: elementRect.top - containerRect.top,
        height: elementRect.height,
      });
    } else {
      setIndicatorStyle({ top: 0, height: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, optimisticActiveIndex, optimisticDevPage, isCollapsed]);


  return (
    <aside className={`
      ${isCollapsed ? 'w-20' : 'w-64'}
      bg-gradient-to-b from-white via-brand-accent/5 to-white dark:from-gray-900 dark:via-brand-accent-hover/10 dark:to-gray-900
      border-r border-brand-accent/20 dark:border-brand-accent-hover/30 flex flex-col h-screen relative overflow-hidden
      transition-none
    `}>
      {/* Subtle gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-accent via-brand-primary to-brand-primary opacity-60 transition-none"></div>

      {/* Logo */}
      <div className="flex-shrink-0 flex justify-center items-center px-4 py-4 border-b border-brand-accent/20 dark:border-brand-accent-hover/30">
        <DashboardLogo size={isCollapsed ? "sm" : "md"} showText={!isCollapsed} />
      </div>

      {/* Navigation Items - Start from top */}
      <nav className="flex-1 pt-6 px-4 overflow-y-auto min-h-0">
        <div ref={navContainerRef} className="relative space-y-1.5">
          {/* Unified Animated Selection Indicator */}
          <div
            className="absolute left-0 right-0 bg-gradient-to-r from-brand-accent/10 to-brand-primary/10 dark:from-brand-accent-hover/40 dark:to-brand-primary-hover/40 rounded-xl shadow-lg shadow-brand-accent/10 dark:shadow-brand-accent/5 pointer-events-none transition-all duration-500 ease-out"
            style={{
              transform: `translateY(${indicatorStyle.top}px)`,
              height: `${indicatorStyle.height}px`,
              opacity: indicatorStyle.height > 0 ? 1 : 0,
            }}
          />

          {/* Active indicator - left border accent */}
          <div
            className="absolute left-0 w-1 bg-gradient-to-b from-brand-accent via-brand-primary to-brand-primary rounded-r-full shadow-lg shadow-brand-accent/50 pointer-events-none transition-all duration-500 ease-out"
            style={{
              top: `${indicatorStyle.top + indicatorStyle.height / 2 - 16}px`,
              height: '32px',
              opacity: indicatorStyle.height > 0 && !isCollapsed ? 1 : 0,
            }}
          />

          {navItems.map((item, index) => {
            // Use optimistic state for immediate visual feedback
            // When optimistic state is set, ONLY use that - ignore pathname
            const active = optimisticActiveIndex >= 0
              ? (optimisticActiveIndex === index && !optimisticDevPage)
              : (!optimisticDevPage && isActive(item.href));

            const isDisabled = !hasKey;

            return (
              <Link
                key={item.href}
                ref={(el) => {
                  navRefs.current[index] = el;
                }}
                href={isDisabled ? '#' : item.href}
                onClick={(e) => {
                  if (isDisabled) {
                    e.preventDefault();
                    return;
                  }
                  // Immediately update UI with optimistic state using flushSync
                  flushSync(() => {
                    setOptimisticActiveIndex(index);
                    setOptimisticDevPage(null); // Clear dev menu selection
                  });
                }}
                className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-normal transition-none
                ${isDisabled
                    ? 'opacity-50 cursor-not-allowed'
                    : active
                      ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-primary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-primary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
                  }
              `}
                title={isDisabled ? 'Set up encryption key first' : item.description}
              >

                <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${active
                    ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                    : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
                  }
              `}>
                  {item.icon}
                </span>

                {/* Text content - always rendered but with opacity transition */}
                <span className={`
                flex-1 font-normal whitespace-nowrap overflow-hidden transition-none
                ${isCollapsed
                    ? 'opacity-0 max-w-0 pointer-events-none'
                    : 'opacity-100 max-w-[200px]'
                  }
              `}>
                  {item.name}
                </span>

                {/* Badge for expanded state */}
                {item.badge && (
                  <span className={`
                  ml-auto flex-shrink-0 w-5 h-5 flex items-center justify-center bg-gradient-to-br from-warning to-warning text-black text-xs font-bold rounded-full shadow-lg shadow-warning/30 animate-pulse
                  transition-none
                  ${isCollapsed
                      ? 'opacity-0 scale-0 max-w-0 pointer-events-none'
                      : 'opacity-100 scale-100 max-w-[20px]'
                    }
                `}>
                    {item.badge}
                  </span>
                )}

                {/* Badge for collapsed state */}
                {item.badge && (
                  <span className={`
                  absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-warning to-warning rounded-full shadow-lg shadow-warning/30 animate-pulse
                  transition-none
                  ${isCollapsed
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-0'
                    }
                `}></span>
                )}
              </Link>
            );
          })}

          {/* Developer Tools - Only in Development */}
          {isFeatureEnabled(Feature.DEV_PANEL) && (
            <>
              <div className={`
              pt-6 pb-2 transition-none overflow-hidden
              ${isCollapsed ? 'opacity-0 max-h-0' : 'opacity-100 max-h-20'}
            `}>
                <div className="px-4 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
                  <span className="whitespace-nowrap">Developer</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
                </div>
              </div>
              <Link
                ref={(el) => { devNavRefs.current[0] = el; }}
                href={!hasKey ? '#' : "/dashboard/dev"}
                onClick={(e) => {
                  if (!hasKey) {
                    e.preventDefault();
                    return;
                  }
                  flushSync(() => {
                    setOptimisticDevPage('/dashboard/dev');
                    setOptimisticActiveIndex(-1); // Clear main menu selection
                  });
                }}
                className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-normal transition-none
                ${!hasKey
                    ? 'opacity-50 cursor-not-allowed'
                    : (optimisticDevPage ? optimisticDevPage === '/dashboard/dev' : pathname === '/dashboard/dev')
                      ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-quaternary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-quaternary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
                  }
              `}
                title={!hasKey ? 'Set up encryption key first' : "Feature flag dashboard"}
              >
                <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${(optimisticDevPage ? optimisticDevPage === '/dashboard/dev' : pathname === '/dashboard/dev')
                    ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                    : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
                  }
              `}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </span>

                {/* Text content with smooth transition */}
                <span className={`
                flex-1 font-normal whitespace-nowrap overflow-hidden transition-none
                ${isCollapsed
                    ? 'opacity-0 max-w-0 pointer-events-none'
                    : 'opacity-100 max-w-[200px]'
                  }
              `}>
                  Feature Flags
                </span>
              </Link>
              {isFeatureEnabled(Feature.COLOR_DEBUG) && (
                <Link
                  ref={(el) => { devNavRefs.current[1] = el; }}
                  href={!hasKey ? '#' : "/dashboard/color-debug"}
                  onClick={(e) => {
                    if (!hasKey) {
                      e.preventDefault();
                      return;
                    }
                    flushSync(() => {
                      setOptimisticDevPage('/dashboard/color-debug');
                      setOptimisticActiveIndex(-1); // Clear main menu selection
                    });
                  }}
                  className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-normal transition-none
                ${!hasKey
                      ? 'opacity-50 cursor-not-allowed'
                      : (optimisticDevPage ? optimisticDevPage === '/dashboard/color-debug' : pathname === '/dashboard/color-debug')
                        ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-quaternary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-quaternary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
                    }
              `}
                  title={!hasKey ? 'Set up encryption key first' : "Debug color schemes"}
                >
                  <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${(optimisticDevPage ? optimisticDevPage === '/dashboard/color-debug' : pathname === '/dashboard/color-debug')
                      ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                      : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
                    }
              `}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </span>

                  {/* Text content with smooth transition */}
                  <span className={`
                flex-1 font-normal whitespace-nowrap overflow-hidden transition-none
                ${isCollapsed
                      ? 'opacity-0 max-w-0 pointer-events-none'
                      : 'opacity-100 max-w-[200px]'
                    }
              `}>
                    Color Debug
                    {totalColorIssues > 0 && (
                      <span className="ml-1.5 text-warning-hover dark:text-warning font-bold text-xs">
                        ({totalColorIssues})
                      </span>
                    )}
                  </span>

                  {/* Badge for collapsed state */}
                  {totalColorIssues > 0 && (
                    <span className={`
                  absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-warning to-warning rounded-full shadow-lg shadow-warning/30
                  transition-none
                  ${isCollapsed
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-0'
                      }
                `}></span>
                  )}
                </Link>
              )}
              {isFeatureEnabled(Feature.AUTO_FILL) && (
                <Link
                  ref={(el) => { devNavRefs.current[2] = el; }}
                  href={!hasKey ? '#' : "/dashboard/test-autofill"}
                  onClick={(e) => {
                    if (!hasKey) {
                      e.preventDefault();
                      return;
                    }
                    flushSync(() => {
                      setOptimisticDevPage('/dashboard/test-autofill');
                      setOptimisticActiveIndex(-1); // Clear main menu selection
                    });
                  }}
                  className={`
                  group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-normal transition-none
                  ${!hasKey
                      ? 'opacity-50 cursor-not-allowed'
                      : (optimisticDevPage ? optimisticDevPage === '/dashboard/test-autofill' : pathname === '/dashboard/test-autofill')
                        ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-quaternary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-quaternary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
                    }
                `}
                  title={!hasKey ? 'Set up encryption key first' : "Test autofill functionality"}
                >
                  <span className={`
                  flex-shrink-0 transition-none
                  ${isCollapsed ? '' : 'mr-3.5'}
                  ${(optimisticDevPage ? optimisticDevPage === '/dashboard/test-autofill' : pathname === '/dashboard/test-autofill')
                      ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                      : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
                    }
                `}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </span>

                  {/* Text content with smooth transition */}
                  <span className={`
                  flex-1 font-normal whitespace-nowrap overflow-hidden transition-none
                  ${isCollapsed
                      ? 'opacity-0 max-w-0 pointer-events-none'
                      : 'opacity-100 max-w-[200px]'
                    }
                `}>
                    Autofill Test
                  </span>
                </Link>
              )}
              {isFeatureEnabled(Feature.UI_LIBRARY) && (
                <Link
                  ref={(el) => { devNavRefs.current[3] = el; }}
                  href={!hasKey ? '#' : "/dashboard/ui-library"}
                  onClick={(e) => {
                    if (!hasKey) {
                      e.preventDefault();
                      return;
                    }
                    flushSync(() => {
                      setOptimisticDevPage('/dashboard/ui-library');
                      setOptimisticActiveIndex(-1); // Clear main menu selection
                    });
                  }}
                  className={`
                  group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-normal transition-none
                  ${!hasKey
                      ? 'opacity-50 cursor-not-allowed'
                      : (optimisticDevPage ? optimisticDevPage === '/dashboard/ui-library' : pathname === '/dashboard/ui-library')
                        ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-quaternary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-quaternary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
                    }
                `}
                  title={!hasKey ? 'Set up encryption key first' : "UI Library"}
                >
                  <span className={`
                  flex-shrink-0 transition-none
                  ${isCollapsed ? '' : 'mr-3.5'}
                  ${(optimisticDevPage ? optimisticDevPage === '/dashboard/ui-library' : pathname === '/dashboard/ui-library')
                      ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                      : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
                    }
                `}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                    </svg>
                  </span>

                  {/* Text content with smooth transition */}
                  <span className={`
                  flex-1 font-normal whitespace-nowrap overflow-hidden transition-none
                  ${isCollapsed
                      ? 'opacity-0 max-w-0 pointer-events-none'
                      : 'opacity-100 max-w-[200px]'
                    }
                `}>
                    UI Library
                  </span>
                </Link>
              )}
            </>
          )}
        </div>
      </nav>

      {/* Toggle Button */}
      <div className="flex-shrink-0 px-4 pb-2">
        <button
          onClick={toggleSidebar}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-none`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className={`text-sm font-normal transition-none ${isCollapsed ? 'opacity-0 max-w-0' : 'opacity-100 max-w-[200px]'}`}>
            {isCollapsed ? '' : 'Collapse'}
          </span>
          <svg className="w-5 h-5 transition-none flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isCollapsed ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            )}
          </svg>
        </button>
      </div>

      {/* Footer - User Menu - Always at bottom */}
      <div className="flex-shrink-0 p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-t from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-none`}
            title={isCollapsed ? user?.displayName || 'User' : undefined}
          >
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-primary-hover rounded-full flex items-center justify-center text-white text-sm font-bold transition-none">
                {user?.displayName?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>

            {/* User info with smooth transition */}
            <div className={`
              flex-1 min-w-0 text-left overflow-hidden transition-none
              ${isCollapsed
                ? 'opacity-0 max-w-0 pointer-events-none'
                : 'opacity-100 max-w-[200px]'
              }
            `}>
              <p className="text-sm font-normal text-gray-900 dark:text-gray-100 truncate whitespace-nowrap">
                {user?.displayName || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate whitespace-nowrap">
                {user?.primaryEmail || 'user@example.com'}
              </p>
            </div>

            {/* Dropdown arrow with smooth transition */}
            <svg className={`
              w-4 h-4 text-gray-400 transition-none
              ${showUserMenu ? 'rotate-180' : ''}
              ${isCollapsed
                ? 'opacity-0 max-w-0 pointer-events-none'
                : 'opacity-100 max-w-[16px]'
              }
            `} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 animate-fadeInScale">
              <button
                onClick={async () => {
                  setShowUserMenu(false);
                  // Sign out using Stack Auth
                  window.location.href = '/handler/signout';
                }}
                className="block w-full text-left px-4 py-2 text-sm text-danger-hover dark:text-danger hover:bg-danger/5 dark:hover:bg-danger-hover/20 transition-colors border-t border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

