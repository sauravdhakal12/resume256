'use client';

import React, { useState, ReactNode } from 'react';

export interface TabItem {
  /**
   * Unique identifier for the tab
   */
  key: string;
  
  /**
   * Label displayed in the tab button
   */
  label: string;
  
  /**
   * Content to display when tab is active
   */
  content: ReactNode;
  
  /**
   * Optional badge count to display
   */
  badge?: number;
}

export interface TabsProps {
  /**
   * Array of tab items
   */
  items: TabItem[];
  
  /**
   * Default active tab key
   */
  defaultActiveKey?: string;
  
  /**
   * Controlled active tab key
   */
  activeKey?: string;
  
  /**
   * Callback when tab changes
   */
  onChange?: (key: string) => void;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Tabs Component
 * 
 * A versatile tabs component for organizing content into switchable panels.
 * Uses design tokens for consistent styling.
 * 
 * @example
 * ```tsx
 * <Tabs
 *   items={[
 *     { key: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
 *     { key: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
 *   ]}
 * />
 * 
 * // Controlled tabs
 * <Tabs
 *   items={items}
 *   activeKey={activeTab}
 *   onChange={setActiveTab}
 * />
 * ```
 */
export function Tabs({
  items,
  defaultActiveKey,
  activeKey: controlledActiveKey,
  onChange,
  className = '',
}: TabsProps) {
  // Internal state for uncontrolled mode
  const [internalActiveKey, setInternalActiveKey] = useState(
    defaultActiveKey || items[0]?.key || ''
  );
  
  // Use controlled or uncontrolled state
  const activeKey = controlledActiveKey !== undefined ? controlledActiveKey : internalActiveKey;
  
  const handleTabChange = (key: string) => {
    if (controlledActiveKey === undefined) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };
  
  const activeItem = items.find(item => item.key === activeKey);
  
  return (
    <div className={className}>
      {/* Tab Navigation */}
      <nav className="flex gap-2 mb-6 select-none border-b border-gray-200 dark:border-gray-700" aria-label="Tabs">
        {items.map(item => (
          <button
            key={item.key}
            className={`relative px-5 py-3 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/30 rounded-t-lg
              ${activeKey === item.key 
                ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 -mb-[2px]' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800/50'
              }`}
            aria-current={activeKey === item.key ? 'page' : undefined}
            onClick={() => handleTabChange(item.key)}
          >
            {item.label}
            {item.badge !== undefined && item.badge > 0 && (
              <span className="ml-2 inline-block bg-purple-600 dark:bg-purple-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>
      
      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeItem?.content}
      </div>
    </div>
  );
}

