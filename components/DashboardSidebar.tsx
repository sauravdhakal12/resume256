'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useMemo } from 'react';
import { validateAllColorSchemes } from '@/lib/resume-colors';
import { ResumeTheme } from '@/lib/types';

interface NavItem {
  name: string;
  href: string;
  icon: React.ReactNode;
  description: string;
  badge?: string;
}

// All templates that support color customization
const SUPPORTED_TEMPLATES: ResumeTheme[] = [
  'executive',
  'professional',
  'modern',
  'consulting',
  'corporate',
  'sidebarpro',
  'creative',
  'metrics',
  'hybridats',
  'technical',
  'cyberpunk',
  'minimal',
  'compact',
  'academic',
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { hasKey } = useEncryption();

  // Calculate total color issues for debug badge
  const totalColorIssues = useMemo(() => {
    if (process.env.NODE_ENV !== 'development') return 0;
    let count = 0;
    SUPPORTED_TEMPLATES.forEach(template => {
      const validations = validateAllColorSchemes(template);
      const failedValidations = validations.filter(v => !v.isValid);
      count += failedValidations.length;
    });
    return count;
  }, []);

  const navItems: NavItem[] = [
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
      name: 'View Demo',
      href: '/demo?from=dashboard',
      description: 'See a demo resume',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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
      badge: !hasKey ? '!' : undefined,
    },
  ];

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

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Navigation
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Manage your resumes
        </p>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
                }
              `}
              title={item.description}
            >
              <span className={`
                flex-shrink-0 mr-3
                ${active ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400'}
              `}>
                {item.icon}
              </span>
              <span className="flex-1">{item.name}</span>
              {item.badge && (
                <span className="ml-auto flex-shrink-0 w-5 h-5 flex items-center justify-center bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Developer Tools - Only in Development */}
        {process.env.NODE_ENV === 'development' && (
          <>
            <div className="pt-4 pb-2">
              <div className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Developer
              </div>
            </div>
            <Link
              href="/dashboard/color-debug"
              className={`
                group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${
                  pathname === '/dashboard/color-debug'
                    ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 shadow-sm'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
                }
              `}
              title="Debug color schemes"
            >
              <span className={`
                flex-shrink-0 mr-3
                ${pathname === '/dashboard/color-debug' ? 'text-purple-600 dark:text-purple-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400'}
              `}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </span>
              <span className="flex-1">
                Color Debug
                {totalColorIssues > 0 && (
                  <span className="ml-1 text-orange-600 dark:text-orange-400 font-bold text-xs">
                    ({totalColorIssues})
                  </span>
                )}
              </span>
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
}

