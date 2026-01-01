'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useScrollSpy } from '@/lib/hooks/common/use-scroll-spy';
import { ResumeContent, Experience, Education, Project } from '@/lib/types';
import { DashboardLogo } from '@/features/dashboard/components';
import { DndContext, closestCenter, DragEndEvent, MouseSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableNavItem from './SortableNavItem';

interface SectionNavigationProps {
  /**
   * Whether the sidebar is collapsed (80px) or expanded (264px)
   */
  isCollapsed: boolean;

  /**
   * Callback to toggle sidebar collapse state
   */
  onToggle: () => void;

  /**
   * Resume content to calculate counts for nested sections
   */
  content?: ResumeContent;

  /**
   * Callback when items are reordered via drag and drop
   */
  onReorder?: (sectionType: 'experience' | 'education' | 'projects', reorderedIds: string[]) => void;

  /**
   * Callback when a new item is added to a section
   */
  onAddItem?: (sectionType: 'experience' | 'education' | 'projects') => void;
}

interface NavSection {
  id: string;
  label: string;
  icon: React.ReactNode;
  count?: number; // For repeatable sections
  items?: NavItem[]; // Nested items for experience, education, projects
}

interface NavItem {
  id: string;
  label: string;
}

/**
 * Section navigation sidebar for resume editor
 * Provides hierarchical navigation with scroll-spy and smooth scrolling
 * 
 * Features:
 * - Fixed left sidebar (collapsible)
 * - Highlights active section as user scrolls
 * - Click to jump to sections
 * - Count badges for repeatable sections (experience, education, projects)
 * - Smooth scroll behavior
 */
export default function SectionNavigation({
  isCollapsed,
  onToggle,
  content,
  onReorder,
  onAddItem,
}: SectionNavigationProps) {
  // State for expanded sections
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['experience', 'education', 'projects']));
  const sectionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  // Drag and drop sensors (desktop only)
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  // Handle drag end for nested items
  const handleDragEnd = (sectionType: 'experience' | 'education' | 'projects') => (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id || !content || !onReorder) return;

    const items = content[sectionType];
    const oldIndex = items.findIndex(item => `${sectionType}-${item.id}` === active.id);
    const newIndex = items.findIndex(item => `${sectionType}-${item.id}` === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    // Type assertion needed because arrayMove expects a specific array type, not a union
    const reordered = arrayMove(items as (Experience | Education | Project)[], oldIndex, newIndex);
    const reorderedIds = reordered.map((item: Experience | Education | Project) => item.id);

    onReorder(sectionType, reorderedIds);
  };

  // Define all resume sections with nested items
  const sections: NavSection[] = useMemo(() => [
    {
      id: 'contact',
      label: 'Contact',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: 'summary',
      label: 'Summary',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      id: 'skills',
      label: 'Skills',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      id: 'experience',
      label: 'Experience',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      count: content?.experience?.length || 0,
      items: content?.experience?.map((exp) => ({
        id: `experience-${exp.id}`,
        label: exp.company || exp.position || 'Untitled Position',
      })) || [],
    },
    {
      id: 'education',
      label: 'Education',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      count: content?.education?.length || 0,
      items: content?.education?.map((edu) => ({
        id: `education-${edu.id}`,
        label: edu.institution || edu.degree || 'Untitled Education',
      })) || [],
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      count: content?.projects?.length || 0,
      items: content?.projects?.map((proj) => ({
        id: `project-${proj.id}`,
        label: proj.name || 'Untitled Project',
      })) || [],
    },
  ], [content]);

  const sectionIds = sections.map(s => s.id);
  // Add all nested item IDs for scroll-spy
  const allItemIds = sections.flatMap(s => 
    s.items && s.items.length > 0 ? s.items.map(item => item.id) : []
  );
  
  const { activeSection, scrollToSection } = useScrollSpy({
    sectionIds: [...sectionIds, ...allItemIds],
    smoothScroll: false, // Disabled for now
  });

  const handleSectionClick = (sectionId: string) => {
    scrollToSection(sectionId);
  };

  // Update indicator position when active section changes
  useEffect(() => {
    // Find the parent section index (not nested item)
    const activeIndex = sections.findIndex(s =>
      s.id === activeSection || s.items?.some(item => item.id === activeSection)
    );

    if (activeIndex === -1) return;

    const button = sectionRefs.current[activeIndex];
    const container = navContainerRef.current;

    if (!button || !container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    setIndicatorStyle({
      top: buttonRect.top - containerRect.top,
      height: buttonRect.height,
    });
  }, [activeSection, expandedSections, sections]);

  // Render a navigation section with optional nested items
  const renderNavSection = (section: NavSection, isCollapsed = false, sectionIndex?: number) => {
    const isActive = activeSection === section.id;
    const hasActiveChild = section.items?.some(item => item.id === activeSection);
    const isExpanded = expandedSections.has(section.id);
    const hasItems = section.items && section.items.length > 0;

    return (
      <div key={section.id}>
        {/* Main section button */}
        <button
          ref={sectionIndex !== undefined ? (el) => { sectionRefs.current[sectionIndex] = el; } : undefined}
          onClick={() => {
            if (hasItems && !isCollapsed) {
              toggleSection(section.id);
            } else {
              handleSectionClick(section.id);
            }
          }}
          className={`
            group relative flex items-center w-full
            ${isCollapsed ? 'justify-center px-2' : 'px-4'} 
            py-3 rounded-xl text-sm font-normal 
            transition-all duration-300 ease-in-out
            ${
              isActive || hasActiveChild
                ? 'text-brand-accent-hover dark:text-brand-accent-light scale-[1.02]'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-brand-accent/5 hover:to-brand-primary/5 dark:hover:from-brand-accent-hover/20 dark:hover:to-brand-primary-hover/20 hover:text-brand-accent-hover dark:hover:text-brand-accent-light hover:scale-[1.01] hover:shadow-md'
            }
          `}
          title={isCollapsed ? section.label : undefined}
        >
          {/* Icon */}
          <span
            className={`
              flex-shrink-0 transition-all duration-300
              ${isCollapsed ? '' : 'mr-3.5'}
              ${
                isActive || hasActiveChild
                  ? 'text-brand-accent-hover dark:text-brand-accent-light scale-110'
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-accent-light group-hover:scale-105'
              }
            `}
          >
            {section.icon}
          </span>

          {/* Label */}
          <span
            className={`
              flex-1 text-left font-normal whitespace-nowrap overflow-hidden 
              transition-all duration-300
              ${
                isCollapsed
                  ? 'opacity-0 max-w-0 pointer-events-none'
                  : 'opacity-100 max-w-[200px] delay-150'
              }
            `}
          >
            {section.label}
          </span>

          {/* Expand/Collapse icon for sections with items */}
          {hasItems && !isCollapsed && (
            <svg
              className={`
                w-4 h-4 ml-2 flex-shrink-0 transition-transform duration-300
                ${isExpanded ? 'rotate-180' : ''}
              `}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}

          {/* Count badge for expanded state */}
          {section.count !== undefined && section.count > 0 && !hasItems && (
            <span
              className={`
                ml-auto flex-shrink-0 
                min-w-[20px] h-5 px-1.5
                flex items-center justify-center 
                bg-gradient-to-br from-brand-accent to-brand-primary 
                text-white text-xs font-bold rounded-full 
                shadow-md shadow-brand-accent/30
                transition-all duration-300
                ${
                  isCollapsed
                    ? 'opacity-0 scale-0 max-w-0 pointer-events-none'
                    : 'opacity-100 scale-100 max-w-[40px] delay-150'
                }
              `}
            >
              {section.count}
            </span>
          )}

          {/* Count badge for collapsed state */}
          {section.count !== undefined && section.count > 0 && !hasItems && (
            <span
              className={`
                absolute -top-1 -right-1 
                min-w-[18px] h-[18px] px-1
                flex items-center justify-center
                bg-gradient-to-br from-brand-accent to-brand-primary 
                text-white text-[10px] font-bold rounded-full 
                shadow-lg shadow-brand-accent/30
                transition-all duration-300
                ${
                  isCollapsed
                    ? 'opacity-100 scale-100 delay-150'
                    : 'opacity-0 scale-0'
                }
              `}
            >
              {section.count}
            </span>
          )}
        </button>

        {/* Nested items with drag and drop */}
        {hasItems && isExpanded && !isCollapsed && (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd(section.id as 'experience' | 'education' | 'projects')}
          >
            <SortableContext
              items={section.items!.map(item => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="ml-8 mt-1 space-y-0.5 overflow-hidden">
                {section.items!.map((item) => {
                  const isItemActive = activeSection === item.id;
                  return (
                    <SortableNavItem
                      key={item.id}
                      id={item.id}
                      label={item.label}
                      isActive={isItemActive}
                      onClick={() => handleSectionClick(item.id)}
                    />
                  );
                })}

                {/* Add New Item Button */}
                {onAddItem && (
                  <button
                    onClick={() => onAddItem(section.id as 'experience' | 'education' | 'projects')}
                    className="flex items-center gap-2 w-full rounded-lg text-xs font-normal px-3 py-2 text-brand-accent-hover dark:text-brand-accent-light hover:bg-brand-accent/5 dark:hover:bg-brand-accent-hover/20 transition-all duration-200"
                    type="button"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Add New</span>
                  </button>
                )}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    );
  };

  // Desktop sidebar
  return (
    <aside
      className={`
        ${isCollapsed ? 'w-20' : 'w-64'}
        bg-gradient-to-b from-white via-brand-accent/5 to-white dark:from-gray-900 dark:via-brand-accent-hover/10 dark:to-gray-900
        border-r border-brand-accent/20 dark:border-brand-accent-hover/30
        flex flex-col h-screen
        fixed left-0 top-0 z-40
        transition-[width] duration-300 ease-in-out
        overflow-hidden
      `}
    >
      {/* Gradient accent on left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-accent via-brand-primary to-brand-primary opacity-60"></div>

      {/* Logo */}
      <div className="flex-shrink-0 flex justify-center items-center px-4 py-4 border-b border-brand-accent/20 dark:border-brand-accent-hover/30">
        <DashboardLogo size={isCollapsed ? "sm" : "md"} showText={!isCollapsed} />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 pt-6 px-4 space-y-1.5 overflow-y-auto min-h-0">
        <div ref={navContainerRef} className="relative space-y-1.5">
          {/* Animated Selection Indicator */}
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

          {sections.map((section, index) => (
            <React.Fragment key={section.id}>
              {renderNavSection(section, isCollapsed, index)}
            </React.Fragment>
          ))}
        </div>
      </nav>

      {/* Toggle Button */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2 border-t border-brand-accent/20 dark:border-brand-accent-hover/30">
        <button
          onClick={onToggle}
          className={`
            w-full flex items-center 
            ${isCollapsed ? 'justify-center' : 'justify-between'} 
            px-3 py-2 rounded-lg 
            hover:bg-brand-accent/10 dark:hover:bg-brand-accent-hover/30 
            text-gray-600 dark:text-gray-400 
            transition-all duration-300
          `}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span
            className={`
              text-sm font-normal transition-all duration-300 
              ${isCollapsed ? 'opacity-0 max-w-0' : 'opacity-100 max-w-[200px] delay-150'}
            `}
          >
            {isCollapsed ? '' : 'Collapse'}
          </span>
          <svg
            className="w-5 h-5 transition-all duration-300 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isCollapsed ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 5l7 7-7 7M5 5l7 7-7 7"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
              />
            )}
          </svg>
        </button>
      </div>
    </aside>
  );
}
