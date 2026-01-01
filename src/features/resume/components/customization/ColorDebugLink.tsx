'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { validateAllColorSchemes } from '@/features/resume/schemes/resume-colors';
import { ALL_TEMPLATES } from '@/features/resume/utils/template-registry';

export default function ColorDebugLink() {
  // Calculate total issues across all templates
  const totalIssues = useMemo(() => {
    let count = 0;
    ALL_TEMPLATES.forEach(template => {
      const validations = validateAllColorSchemes(template);
      const failedValidations = validations.filter(v => !v.isValid);
      count += failedValidations.length;
    });
    return count;
  }, []);

  return (
    <Link
      href="/dashboard/color-debug"
      className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-normal text-foreground hover:bg-brand-accent-bg hover:text-brand-accent transition-all duration-200"
    >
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
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
      <span>
        Color Debug
        {totalIssues > 0 && (
          <span className="ml-1 text-warning font-bold">
            ({totalIssues})
          </span>
        )}
      </span>
    </Link>
  );
}

