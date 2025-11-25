import React from 'react';

interface DashboardTabsProps {
  activeTab: 'all' | 'archived';
  archivedCount: number;
  onTabChange: (tab: 'all' | 'archived') => void;
}

const TABS = [
  { key: 'all', label: 'All Resumes' },
  { key: 'archived', label: 'Archived' },
];

export default function DashboardTabs({ activeTab, archivedCount, onTabChange }: DashboardTabsProps) {
  return (
    <nav className="flex gap-2 mb-6 select-none border-b border-border" aria-label="Dashboard Tabs">
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`relative px-5 py-3 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 rounded-t-lg
            ${activeTab === tab.key
              ? 'text-brand-accent dark:text-brand-accent-light border-b-2 border-brand-accent dark:border-brand-accent-light -mb-[2px]'
              : 'text-muted-dark dark:text-muted-light hover:text-foreground dark:hover:text-foreground hover:bg-surface-hover dark:hover:bg-gray-800/50'
            }`}
          aria-current={activeTab === tab.key ? 'page' : undefined}
          onClick={() => onTabChange(tab.key as 'all' | 'archived')}
        >
          {tab.label}
          {tab.key === 'archived' && archivedCount > 0 && (
            <span className="ml-2 inline-block bg-muted dark:bg-gray-700 text-foreground dark:text-gray-200 text-xs font-semibold px-2 py-0.5 rounded-full animate-fade-in">
              {archivedCount}
            </span>
          )}
        </button>
      ))}
    </nav>
  );
}
