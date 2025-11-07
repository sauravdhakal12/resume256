'use client';

import React, { useState, useRef } from 'react';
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
import { useEncryptedResumes } from '@/lib/crypto/use-encrypted-resumes';
import { useToast } from '@/components/ToastContainer';
import Link from 'next/link';
import { ResumeTheme } from '@/lib/types';

export default function DemoPage() {
  const [selectedTheme, setSelectedTheme] = useState<ResumeTheme>('professional');
  const [isAdding, setIsAdding] = useState(false);
  const [addedCount, setAddedCount] = useState(0);
  const { createEncryptedResume, hasKey } = useEncryptedResumes();
  const { showToast } = useToast();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const themes: { value: ResumeTheme; label: string }[] = [
    { value: 'professional', label: 'Professional' },
    { value: 'modern', label: 'Modern' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'creative', label: 'Creative' },
    { value: 'executive', label: 'Executive' },
    { value: 'technical', label: 'Technical' },
    { value: 'compact', label: 'Compact' },
    { value: 'cyberpunk', label: 'Cyberpunk' },
    { value: 'anime', label: 'Anime' },
    { value: 'retro', label: 'Retro' },
    { value: 'neon', label: 'Neon' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'academic', label: 'Academic' },
    { value: 'startup', label: 'Startup' },
    { value: 'classicats', label: "ClassicATS's Resume" },
    { value: 'sidebarpro', label: 'SidebarPro Resume' },
    { value: 'amazonlp', label: 'Leadership Focused' },
    { value: 'googleswe', label: 'FAANG SWE' },
    { value: 'atsoptimized', label: 'ATS Optimized' },
    { value: 'hybridats', label: 'Hybrid ATS' },
    { value: 'metrics', label: 'Metrics Focused' },
    { value: 'simpleats', label: 'Simple ATS' },
  ];

  const handleAddDemoResumes = async () => {
    if (!hasKey) {
      showToast('Encryption key not found. Please set up encryption first.', 'error');
      return;
    }

    setIsAdding(true);
    setAddedCount(0);

    try {
      // Add the demo template with all theme variants
      for (let i = 0; i < themes.length; i++) {
        const theme = themes[i];
        const title = `Demo Resume - ${theme.label}`;
        try {
          await createEncryptedResume(title, demoResumeContent, theme.value, false);
          setAddedCount(i + 1);
          showToast(`Added: ${title}`, 'success');
        } catch (error) {
          console.error(`Failed to add ${title}:`, error);
          showToast(`Failed to add: ${title}`, 'error');
        }
      }

      showToast(`Successfully added ${themes.length} demo resumes!`, 'success');
    } catch (error) {
      console.error('Error adding demo resumes:', error);
      showToast('Failed to add demo resumes', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const renderTemplate = (theme: ResumeTheme) => {
    switch (theme) {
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
      case 'professional':
      default:
        return <ProfessionalTemplate content={demoResumeContent} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 border-b border-blue-700">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-white/80 hover:text-white mb-3"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Resume Templates</h1>
              <p className="text-white/80 text-sm">Preview the same resume in different theme variants</p>
            </div>
            <button
              onClick={handleAddDemoResumes}
              disabled={isAdding}
              className="bg-white text-blue-600 hover:bg-blue-50 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed px-6 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              {isAdding ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding {addedCount}/{themes.length}...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Demo Resumes to Database
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Theme Selector with Carousel */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-gray-700 dark:text-gray-300 text-sm font-medium whitespace-nowrap">Select Theme:</span>

            {/* Left scroll button */}
            <button
              onClick={() => scroll('left')}
              className="flex-shrink-0 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Scrollable theme buttons container */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <div className="flex gap-3">
                {themes.map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => setSelectedTheme(theme.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border whitespace-nowrap flex-shrink-0 ${
                      selectedTheme === theme.value
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right scroll button */}
            <button
              onClick={() => scroll('right')}
              className="flex-shrink-0 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Template Preview */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          {renderTemplate(selectedTheme)}
        </div>
      </div>
    </div>
  );
}

