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
      <nav className="flex gap-2 mb-6 select-none border-b border-border" aria-label="Tabs">
        {items.map(item => (
          <button
            key={item.key}
            className={`relative px-5 py-3 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 rounded-t-lg
              ${activeKey === item.key
                ? 'text-brand-accent dark:text-brand-accent-light border-b-2 border-brand-accent dark:border-brand-accent-light -mb-[2px]'
                : 'text-muted-dark dark:text-muted-light hover:text-foreground dark:hover:text-foreground hover:bg-surface-hover dark:hover:bg-gray-800/50'
              }`}
            aria-current={activeKey === item.key ? 'page' : undefined}
            onClick={() => handleTabChange(item.key)}
          >
            {item.label}
            {item.badge !== undefined && item.badge > 0 && (
              <span className="ml-2 inline-block bg-brand-accent dark:bg-brand-accent-light text-white text-xs font-bold px-2 py-0.5 rounded-full">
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

