'use client';

import { useRef } from 'react';
import { ResumeTheme } from '@/lib/types';
import { demoResumeContent } from '@/lib/demo-resumes';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import AnimeTemplate from '@/components/resume-templates/AnimeTemplate';
import RetroTemplate from '@/components/resume-templates/RetroTemplate';
import NeonTemplate from '@/components/resume-templates/NeonTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import StartupTemplate from '@/components/resume-templates/StartupTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';

interface TemplateInfo {
  value: ResumeTheme;
  label: string;
  description: string;
}

const templates: TemplateInfo[] = [
  // Professional/Traditional templates first
  { value: 'professional', label: 'Professional', description: 'Classic and timeless' },
  { value: 'modern', label: 'Modern', description: 'Contemporary design' },
  { value: 'minimal', label: 'Minimal', description: 'Clean and simple' },
  { value: 'executive', label: 'Executive', description: 'Elegant sidebar layout' },
  { value: 'corporate', label: 'Corporate', description: 'Fortune 500 style' },
  { value: 'consulting', label: 'Consulting', description: 'McKinsey/BCG style' },
  { value: 'academic', label: 'Academic', description: 'Scholarly design' },
  { value: 'compact', label: 'Compact', description: 'Space-efficient' },
  { value: 'classicats', label: "ClassicATS's Resume", description: 'ATS-optimized favorite' },
  { value: 'sidebarpro', label: 'SidebarPro Resume', description: 'Two-column minimalist' },
  { value: 'amazonlp', label: 'Leadership Focused', description: 'Leadership principles focused' },
  { value: 'googleswe', label: 'FAANG SWE', description: 'Clean, accomplishment-focused' },
  { value: 'atsoptimized', label: 'ATS Optimized', description: 'Maximum ATS compatibility' },
  { value: 'hybridats', label: 'Hybrid ATS', description: 'ATS-friendly + visual' },
  { value: 'metrics', label: 'Metrics Focused', description: 'Emphasizes numbers & impact' },
  { value: 'simpleats', label: 'Simple ATS', description: 'Ultra-simple, highest parse rate' },
  // Colorful/Creative templates last
  { value: 'creative', label: 'Creative', description: 'Bold and colorful' },
  { value: 'startup', label: 'Startup', description: 'Modern startup-friendly' },
  { value: 'technical', label: 'Technical', description: 'Terminal-style for developers' },
  { value: 'cyberpunk', label: 'Cyberpunk', description: 'Futuristic tech aesthetic' },
  { value: 'anime', label: 'Anime', description: 'Anime/manga inspired' },
  { value: 'retro', label: 'Retro', description: 'Vintage 70s/80s style' },
  { value: 'neon', label: 'Neon', description: 'Bold neon colors' },
];

interface TemplatePreviewThumbnailProps {
  theme: ResumeTheme;
  label: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
}

function TemplatePreviewThumbnail({ theme, label, description, isSelected, onClick }: TemplatePreviewThumbnailProps) {
  const renderTemplate = () => {
    switch (theme) {
      case 'professional':
        return <ProfessionalTemplate content={demoResumeContent} />;
      case 'modern':
        return <ModernTemplate content={demoResumeContent} />;
      case 'minimal':
        return <MinimalTemplate content={demoResumeContent} />;
      case 'creative':
        return <CreativeTemplate content={demoResumeContent} />;
      case 'executive':
        return <ExecutiveTemplate content={demoResumeContent} />;
      case 'technical':
        return <TechnicalTemplate content={demoResumeContent} />;
      case 'compact':
        return <CompactTemplate content={demoResumeContent} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={demoResumeContent} />;
      case 'anime':
        return <AnimeTemplate content={demoResumeContent} />;
      case 'retro':
        return <RetroTemplate content={demoResumeContent} />;
      case 'neon':
        return <NeonTemplate content={demoResumeContent} />;
      case 'corporate':
        return <CorporateTemplate content={demoResumeContent} />;
      case 'consulting':
        return <ConsultingTemplate content={demoResumeContent} />;
      case 'academic':
        return <AcademicTemplate content={demoResumeContent} />;
      case 'startup':
        return <StartupTemplate content={demoResumeContent} />;
      case 'classicats':
        return <ClassicATSTemplate content={demoResumeContent} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={demoResumeContent} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={demoResumeContent} />;
      case 'googleswe':
        return <FAANGSWETemplate content={demoResumeContent} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={demoResumeContent} />;
      case 'hybridats':
        return <HybridATSTemplate content={demoResumeContent} />;
      case 'metrics':
        return <MetricsTemplate content={demoResumeContent} />;
      case 'simpleats':
        return <SimpleATSTemplate content={demoResumeContent} />;
      default:
        return <ProfessionalTemplate content={demoResumeContent} />;
    }
  };

  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col rounded-lg overflow-hidden transition-all duration-200 w-full text-left ${
        isSelected
          ? 'ring-3 ring-blue-500 shadow-xl'
          : 'ring-1 ring-gray-200 hover:ring-blue-400 hover:shadow-lg'
      }`}
    >
      {/* Template Preview - A4 aspect ratio but shorter */}
      <div className="relative bg-white overflow-hidden" style={{ width: '100%', paddingBottom: '100%' }}>
        <div className="absolute inset-0 overflow-hidden">
          {/* Zoom container - scales content to fill width consistently */}
          <div
            className="absolute left-1/2 top-0"
            style={{
              width: '800px',
              marginLeft: '-400px',
              transform: 'scale(0.43)',
              transformOrigin: 'top center'
            }}
          >
            {renderTemplate()}
          </div>
        </div>
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 pointer-events-none" />
        {/* Hover/Selected overlay */}
        <div className={`absolute inset-0 bg-blue-600/5 transition-opacity duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`} />
      </div>

      {/* Template Info */}
      <div className={`px-3 py-2.5 text-left transition-all duration-200 ${
        isSelected
          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
          : 'bg-white border-t border-gray-100'
      }`}>
        <div className={`font-semibold text-sm mb-0.5 truncate ${
          isSelected ? 'text-white' : 'text-gray-900'
        }`}>{label}</div>
        <div className={`text-xs line-clamp-1 ${
          isSelected ? 'text-blue-50' : 'text-gray-500'
        }`}>
          {description}
        </div>
      </div>

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1.5 shadow-lg ring-2 ring-white/50">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </button>
  );
}

interface TemplatePreviewGridProps {
  selectedTheme: ResumeTheme;
  onSelectTheme: (theme: ResumeTheme) => void;
  vertical?: boolean;
}

export default function TemplatePreviewGrid({ selectedTheme, onSelectTheme, vertical = false }: TemplatePreviewGridProps) {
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
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-transparent hover:scrollbar-thumb-blue-500"
          style={{ scrollbarWidth: 'thin' }}
        >
          {templates.map((template) => (
            <div key={template.value} className="flex-shrink-0">
              <TemplatePreviewThumbnail
                theme={template.value}
                label={template.label}
                description={template.description}
                isSelected={selectedTheme === template.value}
                onClick={() => onSelectTheme(template.value)}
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
        className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-gray-100 hover:scrollbar-thumb-blue-500 px-8"
        style={{ scrollbarWidth: 'thin' }}
      >
        {templates.map((template) => (
          <div key={template.value} className="flex-shrink-0 snap-start" style={{ width: '260px', minWidth: '260px' }}>
            <TemplatePreviewThumbnail
              theme={template.value}
              label={template.label}
              description={template.description}
              isSelected={selectedTheme === template.value}
              onClick={() => onSelectTheme(template.value)}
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

