'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useMemo, useState, useRef, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { validateAllColorSchemes } from '@/lib/resume-colors';
import { ALL_TEMPLATES } from '@/lib/template-registry';
import DashboardLogo from './DashboardLogo';
import { useDashboardState } from '@/lib/contexts/dashboard-state-context';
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
}

export default function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname();
  const { hasKey } = useEncryption();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { state, toggleSidebar } = useDashboardState();
  const isCollapsed = state.sidebarCollapsed;
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const devNavRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [devIndicatorStyle, setDevIndicatorStyle] = useState({ top: 0, height: 0 });
  const [optimisticActiveIndex, setOptimisticActiveIndex] = useState<number>(-1);
  const [optimisticDevPage, setOptimisticDevPage] = useState<string | null>(null);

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
  ], []);

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      // Dashboard is active for home and edit pages (not for /new)
      return pathname === '/dashboard' || (pathname?.startsWith('/dashboard/resumes/') && pathname.includes('/edit'));
    }
    if (href === '/dashboard/resumes/new') {
      // New page is only active when exactly on that route
      return pathname === '/dashboard/resumes/new';
    }
    return pathname?.startsWith(href);
  };

  // Update indicator position - use optimistic state for instant feedback
  useEffect(() => {
    // Check if we're on a developer page
    const devPages = ['/dashboard/dev', '/dashboard/color-debug', '/dashboard/test-autofill', '/dashboard/ui-showcase'];
    const isOnDevPage = optimisticDevPage || devPages.some(page => pathname === page);
    
    // Hide main menu indicator if on a developer page
    if (isOnDevPage) {
      setIndicatorStyle({ top: 0, height: 0 });
      return;
    }
    
    // Prefer optimistic state if set, otherwise fall back to pathname-based detection
    const activeIndex = optimisticActiveIndex >= 0 
      ? optimisticActiveIndex 
      : navItems.findIndex(item => isActive(item.href));
    
    if (activeIndex !== -1) {
      const activeElement = navRefs.current[activeIndex];
      if (activeElement) {
        const parent = activeElement.parentElement;
        if (parent) {
          const parentRect = parent.getBoundingClientRect();
          const elementRect = activeElement.getBoundingClientRect();
          
          setIndicatorStyle({
            top: elementRect.top - parentRect.top,
            height: elementRect.height,
          });
        }
      }
    } else {
      setIndicatorStyle({ top: 0, height: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, optimisticActiveIndex, optimisticDevPage, isCollapsed]);

  // Update developer section indicator position
  useEffect(() => {
    const devPages = [
      '/dashboard/dev',
      '/dashboard/color-debug',
      '/dashboard/test-autofill',
      '/dashboard/ui-showcase'
    ];
    
    const activeDevIndex = optimisticDevPage 
      ? devPages.indexOf(optimisticDevPage)
      : devPages.findIndex(page => pathname === page);
    
    if (activeDevIndex !== -1 && devNavRefs.current[activeDevIndex]) {
      const activeElement = devNavRefs.current[activeDevIndex];
      if (activeElement) {
        const parent = activeElement.parentElement;
        if (parent) {
          const parentRect = parent.getBoundingClientRect();
          const elementRect = activeElement.getBoundingClientRect();
          
          setDevIndicatorStyle({
            top: elementRect.top - parentRect.top,
            height: elementRect.height,
          });
        }
      }
    } else {
      setDevIndicatorStyle({ top: 0, height: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, optimisticDevPage, isCollapsed]);

  return (
    <aside className={`
      ${isCollapsed ? 'w-20' : 'w-64'}
      bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-800/30 dark:to-gray-900
      border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen relative overflow-hidden
      transition-[width] duration-300 ease-in-out
    `}>
      {/* Subtle gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 opacity-60 transition-opacity duration-300"></div>

      {/* Logo */}
      <div className="flex-shrink-0 px-4 pt-6 pb-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <DashboardLogo size={isCollapsed ? "sm" : "md"} showText={!isCollapsed} />
      </div>

      {/* Navigation Items - Start from top */}
      <nav className="flex-1 pt-6 px-4 space-y-1.5 overflow-y-auto min-h-0">
        <div className="relative space-y-1.5">
          {/* Animated Selection Indicator */}
          <div
            className="absolute left-0 right-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-xl shadow-lg shadow-blue-500/10 dark:shadow-blue-500/5 pointer-events-none transition-all duration-500 ease-out"
            style={{
              transform: `translateY(${indicatorStyle.top}px)`,
              height: `${indicatorStyle.height}px`,
              opacity: indicatorStyle.height > 0 ? 1 : 0,
            }}
          />

          {/* Active indicator - left border accent */}
          <div
            className="absolute left-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 rounded-r-full shadow-lg shadow-blue-500/50 pointer-events-none transition-all duration-500 ease-out"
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
          return (
            <Link
              key={item.href}
              ref={(el) => {
                navRefs.current[index] = el;
              }}
              href={item.href}
              onClick={() => {
                // Immediately update UI with optimistic state using flushSync
                flushSync(() => {
                  setOptimisticActiveIndex(index);
                  setOptimisticDevPage(null); // Clear dev menu selection
                });
              }}
              className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-medium transition-none
                ${
                  active
                    ? 'text-blue-700 dark:text-blue-300 scale-[1.02]'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 dark:hover:from-gray-800/50 dark:hover:to-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100 hover:scale-[1.01] hover:shadow-md'
                }
              `}
              title={item.description}
            >

              <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${active
                  ? 'text-blue-600 dark:text-blue-400 scale-110'
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:scale-105'
                }
              `}>
                {item.icon}
              </span>

              {/* Text content - always rendered but with opacity transition */}
              <span className={`
                flex-1 font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                ${isCollapsed
                  ? 'opacity-0 max-w-0 pointer-events-none'
                  : 'opacity-100 max-w-[200px] delay-150'
                }
              `}>
                {item.name}
              </span>

              {/* Badge for expanded state */}
              {item.badge && (
                <span className={`
                  ml-auto flex-shrink-0 w-5 h-5 flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-500 text-black text-xs font-bold rounded-full shadow-lg shadow-yellow-500/30 animate-pulse
                  transition-all duration-300
                  ${isCollapsed
                    ? 'opacity-0 scale-0 max-w-0 pointer-events-none'
                    : 'opacity-100 scale-100 max-w-[20px] delay-150'
                  }
                `}>
                  {item.badge}
                </span>
              )}

              {/* Badge for collapsed state */}
              {item.badge && (
                <span className={`
                  absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-lg shadow-yellow-500/30 animate-pulse
                  transition-all duration-300
                  ${isCollapsed
                    ? 'opacity-100 scale-100 delay-150'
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
              pt-6 pb-2 transition-all duration-300 overflow-hidden
              ${isCollapsed ? 'opacity-0 max-h-0' : 'opacity-100 max-h-20 delay-150'}
            `}>
              <div className="px-4 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
                <span className="whitespace-nowrap">Developer</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
              </div>
            </div>
            <div className="relative space-y-1.5">
              {/* Animated Selection Indicator for Developer Section */}
              <div
                className="absolute left-0 right-0 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl shadow-lg shadow-purple-500/10 dark:shadow-purple-500/5 pointer-events-none transition-all duration-500 ease-out"
                style={{
                  transform: `translateY(${devIndicatorStyle.top}px)`,
                  height: `${devIndicatorStyle.height}px`,
                  opacity: devIndicatorStyle.height > 0 ? 1 : 0,
                }}
              />

              {/* Active indicator - left border accent */}
              <div
                className="absolute left-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 rounded-r-full shadow-lg shadow-purple-500/50 pointer-events-none transition-all duration-500 ease-out"
                style={{
                  top: `${devIndicatorStyle.top + devIndicatorStyle.height / 2 - 16}px`,
                  height: '32px',
                  opacity: devIndicatorStyle.height > 0 && !isCollapsed ? 1 : 0,
                }}
              />
            <Link
              ref={(el) => { devNavRefs.current[0] = el; }}
              href="/dashboard/dev"
              onClick={() => {
                flushSync(() => {
                  setOptimisticDevPage('/dashboard/dev');
                  setOptimisticActiveIndex(-1); // Clear main menu selection
                });
              }}
              className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-medium transition-none
                ${
                  (optimisticDevPage ? optimisticDevPage === '/dashboard/dev' : pathname === '/dashboard/dev')
                    ? 'text-purple-700 dark:text-purple-300 scale-[1.02]'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:text-purple-700 dark:hover:text-purple-300 hover:scale-[1.01] hover:shadow-md'
                }
              `}
              title="Feature flag dashboard"
            >
              <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${(optimisticDevPage ? optimisticDevPage === '/dashboard/dev' : pathname === '/dashboard/dev')
                  ? 'text-purple-600 dark:text-purple-400 scale-110'
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-purple-500 dark:group-hover:text-purple-400 group-hover:scale-105'
                }
              `}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </span>

              {/* Text content with smooth transition */}
              <span className={`
                flex-1 font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                ${isCollapsed
                  ? 'opacity-0 max-w-0 pointer-events-none'
                  : 'opacity-100 max-w-[200px] delay-150'
                }
              `}>
                Feature Flags
              </span>
            </Link>
            {isFeatureEnabled(Feature.COLOR_DEBUG) && (
              <Link
                ref={(el) => { devNavRefs.current[1] = el; }}
                href="/dashboard/color-debug"
                onClick={() => {
                  flushSync(() => {
                    setOptimisticDevPage('/dashboard/color-debug');
                    setOptimisticActiveIndex(-1); // Clear main menu selection
                  });
                }}
              className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-medium transition-none
                ${
                  (optimisticDevPage ? optimisticDevPage === '/dashboard/color-debug' : pathname === '/dashboard/color-debug')
                    ? 'text-purple-700 dark:text-purple-300 scale-[1.02]'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:text-purple-700 dark:hover:text-purple-300 hover:scale-[1.01] hover:shadow-md'
                }
              `}
              title="Debug color schemes"
            >
              <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${(optimisticDevPage ? optimisticDevPage === '/dashboard/color-debug' : pathname === '/dashboard/color-debug')
                  ? 'text-purple-600 dark:text-purple-400 scale-110'
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-purple-500 dark:group-hover:text-purple-400 group-hover:scale-105'
                }
              `}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </span>

              {/* Text content with smooth transition */}
              <span className={`
                flex-1 font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                ${isCollapsed
                  ? 'opacity-0 max-w-0 pointer-events-none'
                  : 'opacity-100 max-w-[200px] delay-150'
                }
              `}>
                Color Debug
                {totalColorIssues > 0 && (
                  <span className="ml-1.5 text-orange-600 dark:text-orange-400 font-bold text-xs">
                    ({totalColorIssues})
                  </span>
                )}
              </span>

              {/* Badge for collapsed state */}
              {totalColorIssues > 0 && (
                <span className={`
                  absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full shadow-lg shadow-orange-500/30
                  transition-all duration-300
                  ${isCollapsed
                    ? 'opacity-100 scale-100 delay-150'
                    : 'opacity-0 scale-0'
                  }
                `}></span>
              )}
            </Link>
            )}
            {isFeatureEnabled(Feature.AUTO_FILL) && (
              <Link
                ref={(el) => { devNavRefs.current[2] = el; }}
                href="/dashboard/test-autofill"
                onClick={() => {
                  flushSync(() => {
                    setOptimisticDevPage('/dashboard/test-autofill');
                    setOptimisticActiveIndex(-1); // Clear main menu selection
                  });
                }}
                className={`
                  group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-medium transition-none
                  ${
                    (optimisticDevPage ? optimisticDevPage === '/dashboard/test-autofill' : pathname === '/dashboard/test-autofill')
                      ? 'text-purple-700 dark:text-purple-300 scale-[1.02]'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:text-purple-700 dark:hover:text-purple-300 hover:scale-[1.01] hover:shadow-md'
                  }
                `}
                title="Test autofill functionality"
              >
                <span className={`
                  flex-shrink-0 transition-none
                  ${isCollapsed ? '' : 'mr-3.5'}
                  ${(optimisticDevPage ? optimisticDevPage === '/dashboard/test-autofill' : pathname === '/dashboard/test-autofill')
                    ? 'text-purple-600 dark:text-purple-400 scale-110'
                    : 'text-gray-400 dark:text-gray-500 group-hover:text-purple-500 dark:group-hover:text-purple-400 group-hover:scale-105'
                  }
                `}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>

                {/* Text content with smooth transition */}
                <span className={`
                  flex-1 font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                  ${isCollapsed
                    ? 'opacity-0 max-w-0 pointer-events-none'
                    : 'opacity-100 max-w-[200px] delay-150'
                  }
                `}>
                  Autofill Test
                </span>
              </Link>
            )}
            <Link
              ref={(el) => { devNavRefs.current[3] = el; }}
              href="/dashboard/ui-showcase"
              onClick={() => {
                flushSync(() => {
                  setOptimisticDevPage('/dashboard/ui-showcase');
                  setOptimisticActiveIndex(-1); // Clear main menu selection
                });
              }}
              className={`
                group relative flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4'} py-3 rounded-xl text-sm font-medium transition-none
                ${
                  (optimisticDevPage ? optimisticDevPage === '/dashboard/ui-showcase' : pathname === '/dashboard/ui-showcase')
                    ? 'text-purple-700 dark:text-purple-300 scale-[1.02]'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:text-purple-700 dark:hover:text-purple-300 hover:scale-[1.01] hover:shadow-md'
                }
              `}
              title="UI component showcase"
            >
              <span className={`
                flex-shrink-0 transition-none
                ${isCollapsed ? '' : 'mr-3.5'}
                ${(optimisticDevPage ? optimisticDevPage === '/dashboard/ui-showcase' : pathname === '/dashboard/ui-showcase')
                  ? 'text-purple-600 dark:text-purple-400 scale-110'
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-purple-500 dark:group-hover:text-purple-400 group-hover:scale-105'
                }
              `}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                </svg>
              </span>

              {/* Text content with smooth transition */}
              <span className={`
                flex-1 font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                ${isCollapsed
                  ? 'opacity-0 max-w-0 pointer-events-none'
                  : 'opacity-100 max-w-[200px] delay-150'
                }
              `}>
                UI Showcase
              </span>
            </Link>
            </div>
          </>
        )}
        </div>
      </nav>

      {/* Toggle Button */}
      <div className="flex-shrink-0 px-4 pb-2">
        <button
          onClick={toggleSidebar}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-all duration-300`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className={`text-sm font-medium transition-all duration-300 ${isCollapsed ? 'opacity-0 max-w-0' : 'opacity-100 max-w-[200px] delay-150'}`}>
            {isCollapsed ? '' : 'Collapse'}
          </span>
          <svg className="w-5 h-5 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300`}
            title={isCollapsed ? user?.displayName || 'User' : undefined}
          >
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-semibold transition-all duration-300">
                {user?.displayName?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>

            {/* User info with smooth transition */}
            <div className={`
              flex-1 min-w-0 text-left overflow-hidden transition-all duration-300
              ${isCollapsed
                ? 'opacity-0 max-w-0 pointer-events-none'
                : 'opacity-100 max-w-[200px] delay-150'
              }
            `}>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate whitespace-nowrap">
                {user?.displayName || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate whitespace-nowrap">
                {user?.primaryEmail || 'user@example.com'}
              </p>
            </div>

            {/* Dropdown arrow with smooth transition */}
            <svg className={`
              w-4 h-4 text-gray-400 transition-all duration-300
              ${showUserMenu ? 'rotate-180' : ''}
              ${isCollapsed
                ? 'opacity-0 max-w-0 pointer-events-none'
                : 'opacity-100 max-w-[16px] delay-150'
              }
            `} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 animate-fadeInScale">
              <Link
                href="/dashboard/security"
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                onClick={() => setShowUserMenu(false)}
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Security
                </div>
              </Link>
              <button
                onClick={async () => {
                  setShowUserMenu(false);
                  // Sign out using Stack Auth
                  window.location.href = '/handler/signout';
                }}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors border-t border-gray-200 dark:border-gray-700"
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

