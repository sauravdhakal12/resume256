'use client';

import React, { useRef, Suspense } from 'react';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import { getDemoContentForTemplate, type DemoPersona } from '@/features/resume/data/demo-personas';
import { TEMPLATE_METADATA } from '@/features/resume/utils/template-metadata';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import Loading from '@/components/ui/loaders/Loading';

const templates = TEMPLATE_METADATA;

// Type for persona cache passed from parent
type PersonaCache = Record<string, { content: ResumeContent; persona: DemoPersona }>;

interface TemplatePreviewThumbnailProps {
  theme: ResumeTheme;
  label: string;
  description: string;
  industries: string[];
  isSelected: boolean;
  onClick: () => void;
  personaContent?: ResumeContent; // Optional: use random persona content if provided
}

// Memoize thumbnail to prevent re-renders when siblings change
const TemplatePreviewThumbnail = React.memo(({ theme, label, description, industries, isSelected, onClick, personaContent }: TemplatePreviewThumbnailProps) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const thumbnailRef = React.useRef<HTMLButtonElement>(null);
  
  // Use provided persona content or fall back to fixed content
  const content = personaContent || getDemoContentForTemplate(theme);

  // Only render template when visible in viewport
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once visible, stay rendered (no flickering on scroll)
          observer.disconnect();
        }
      },
      { rootMargin: '50px' } // Load slightly before entering viewport
    );

    if (thumbnailRef.current) {
      observer.observe(thumbnailRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={thumbnailRef}
      onClick={onClick}
      className={`group relative flex flex-col rounded-lg overflow-hidden transition-all duration-200 w-full text-left ${
        isSelected
          ? 'ring-3 ring-gray-400 dark:ring-gray-600 shadow-xl'
          : 'ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-gray-300 dark:hover:ring-gray-500 hover:shadow-lg'
      }`}
    >
      {/* Template Preview - A4 aspect ratio but shorter */}
      <div className="relative bg-white overflow-hidden" style={{ width: '100%', paddingBottom: '100%' }}>
        <div className="absolute inset-0 overflow-hidden">
          {/* Zoom container - scales content to fill width consistently */}
          {isVisible ? (
            <Suspense fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                <Loading size="xs" />
              </div>
            }>
              <div
                className="absolute left-1/2 top-0"
                style={{
                  width: '800px',
                  marginLeft: '-400px',
                  transform: 'scale(0.33)',
                  transformOrigin: 'top center'
                }}
              >
                {React.createElement(getTemplateComponent(theme), { 
                  content,
                  animationEnabled: false  // Disable for grid thumbnails
                })}
              </div>
            </Suspense>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <Loading size="xs" />
            </div>
          )}
        </div>
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 pointer-events-none" />
        {/* Hover/Selected overlay */}
        <div className={`absolute inset-0 bg-gray-900/5 dark:bg-gray-700/20 transition-opacity duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`} />
      </div>

      {/* Template Info */}
      <div className={`px-2.5 py-1.5 text-left transition-all duration-200 ${
        isSelected
          ? 'bg-gray-100 dark:bg-gradient-to-r dark:from-gray-700 dark:to-gray-800'
          : 'bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700'
      }`}>
        <div className={`font-bold text-xs mb-0 truncate ${
          isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-100'
        }`}>{label}</div>
        <div className={`text-[10px] line-clamp-1 ${
          isSelected ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400'
        }`}>
          {description}
        </div>
        {/* Industry Tags */}
        <div className="flex flex-wrap gap-1 mt-1.5">
          {industries.slice(0, 2).map((industry, idx) => (
            <span
              key={idx}
              className={`text-[9px] px-1.5 py-0.5 rounded ${
                isSelected
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white'
                  : 'bg-brand-accent/5 dark:bg-gray-700 text-brand-accent-hover dark:text-gray-300'
              }`}
            >
              {industry}
            </span>
          ))}
          {industries.length > 2 && (
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded ${
                isSelected
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white'
                  : 'bg-brand-accent/5 dark:bg-gray-700 text-brand-accent-hover dark:text-gray-300'
              }`}
            >
              +{industries.length - 2}
            </span>
          )}
        </div>
      </div>

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute top-1.5 right-1.5 bg-gray-700 dark:bg-gray-600 text-white rounded-full p-1 shadow-lg ring-2 ring-white/50 dark:ring-gray-400/50">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </button>
  );
}, (prevProps, nextProps) => {
  // Only re-render if these specific props change
  return prevProps.theme === nextProps.theme &&
         prevProps.isSelected === nextProps.isSelected &&
         prevProps.personaContent === nextProps.personaContent;
});

TemplatePreviewThumbnail.displayName = 'TemplatePreviewThumbnail';

interface TemplatePreviewGridProps {
  selectedTheme: ResumeTheme;
  onSelectTheme: (theme: ResumeTheme) => void;
  vertical?: boolean;
  personaCache?: PersonaCache; // Optional: random persona content for each template
}

export default function TemplatePreviewGrid({ selectedTheme, onSelectTheme, vertical = false, personaCache }: TemplatePreviewGridProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right' | 'up' | 'down') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 280; // Scroll by ~1 item width/height (260px + gap)
      if (vertical) {
        const newScrollTop = scrollContainerRef.current.scrollTop + (direction === 'down' ? scrollAmount : -scrollAmount);
        scrollContainerRef.current.scrollTo({
          top: newScrollTop,
          behavior: 'smooth'
        });
      } else {
        const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
        scrollContainerRef.current.scrollTo({
          left: newScrollLeft,
          behavior: 'smooth'
        });
      }
    }
  };

  if (vertical) {
    return (
      <div className="h-full relative flex flex-col">
        {/* Vertical scrollable column */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-2 py-2 space-y-2 scrollbar-thin scrollbar-thumb-brand-accent-light scrollbar-track-transparent hover:scrollbar-thumb-brand-accent"
          style={{ scrollbarWidth: 'thin' }}
        >
          {templates.map((template) => (
            <div key={template.value} className="flex-shrink-0">
              <TemplatePreviewThumbnail
                theme={template.value}
                label={template.label}
                description={template.description}
                industries={template.industries}
                isSelected={selectedTheme === template.value}
                onClick={() => onSelectTheme(template.value)}
                personaContent={personaCache?.[template.value]?.content}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative group">
      {/* Left Arrow */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100 border border-gray-200"
        aria-label="Scroll left"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Horizontal scrollable single row */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-accent-light scrollbar-track-gray-100 hover:scrollbar-thumb-brand-accent px-8"
        style={{ scrollbarWidth: 'thin' }}
      >
        {templates.map((template) => (
          <div key={template.value} className="flex-shrink-0 snap-start" style={{ width: '260px', minWidth: '260px' }}>
            <TemplatePreviewThumbnail
              theme={template.value}
              label={template.label}
              description={template.description}
              industries={template.industries}
              isSelected={selectedTheme === template.value}
              onClick={() => onSelectTheme(template.value)}
              personaContent={personaCache?.[template.value]?.content}
            />
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100 border border-gray-200"
        aria-label="Scroll right"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

