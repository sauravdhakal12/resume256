import React from 'react';

interface DashboardTabsProps {
  activeTab: 'all' | 'archived' | 'analytics';
  archivedCount: number;
  onTabChange: (tab: 'all' | 'archived' | 'analytics') => void;
}

const TABS = [
  { key: 'all', label: 'All Resumes' },
  { key: 'archived', label: 'Archived' },
  { key: 'analytics', label: 'Analytics' },
];

export default function DashboardTabs({ activeTab, archivedCount, onTabChange }: DashboardTabsProps) {
  return (
    <nav className="flex gap-4 mb-6 select-none" aria-label="Dashboard Tabs">
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`relative px-5 py-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/30
            ${activeTab === tab.key ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105' : 'bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-gray-100 hover:bg-purple-50 dark:hover:bg-purple-900/30'}`}
          aria-current={activeTab === tab.key ? 'page' : undefined}
          onClick={() => onTabChange(tab.key as 'all' | 'archived' | 'analytics')}
        >
          {tab.label}
          {tab.key === 'archived' && archivedCount > 0 && (
            <span className="ml-2 inline-block bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-fade-in">
              {archivedCount}
            </span>
          )}
        </button>
      ))}
    </nav>
  );
}
