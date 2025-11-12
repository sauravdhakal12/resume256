'use client';

import React, { useCallback, useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { demoResumeContent } from '@/lib/demo-resumes';
import ColorSchemePicker from '@/components/ColorSchemePicker';
import Loading from '@/components/Loading';
import { TEMPLATE_COLOR_CONFIGS } from '@/lib/resume-colors';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';
import Link from 'next/link';
import { ResumeTheme } from '@/lib/types';
import TemplatePreviewGrid from '@/components/TemplatePreviewGrid';
import TemplateInfoPanel from '@/components/TemplateInfoPanel';

function DemoPdfDownload({ selectedTheme, colorScheme }: { selectedTheme: ResumeTheme; colorScheme: string }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    try {
      const url = `/api/public/demo/pdf?theme=${encodeURIComponent(selectedTheme)}&colorScheme=${encodeURIComponent(colorScheme)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to generate PDF');
      const blob = await res.blob();
      const dlUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `Demo Resume - ${selectedTheme}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(dlUrl);
    } catch (e) {
      console.error('Error downloading demo PDF:', e);
      alert('Failed to download PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  }, [selectedTheme, colorScheme]);

  return (
    <div className="fixed top-32 right-6 z-50">
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="group relative bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        aria-label={downloading ? "Generating PDF..." : "Download PDF"}
      >
        {downloading ? (
          <svg
            className="w-5 h-5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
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
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        )}
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {downloading ? "Generating PDF..." : "Download PDF"}
        </span>
      </button>
    </div>
  );
}

function DemoPageContent() {
  const searchParams = useSearchParams();
  const fromDashboard = searchParams.get('from') === 'dashboard';
  const [selectedTheme, setSelectedTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>(() => {
    // Initialize with the default color scheme for the initial template
    return TEMPLATE_COLOR_CONFIGS['professional'].defaultScheme;
  });

  // Update color scheme when template changes
  useEffect(() => {
    const config = TEMPLATE_COLOR_CONFIGS[selectedTheme];
    if (config.supportsCustomColors && config.defaultScheme) {
      setColorScheme(config.defaultScheme);
    }
  }, [selectedTheme]);

  const themes: { value: ResumeTheme; label: string; description: string }[] = [
    { value: 'professional', label: 'Professional', description: 'Classic and timeless' },
    { value: 'modern', label: 'Modern', description: 'Contemporary design' },
    { value: 'minimal', label: 'Minimal', description: 'Clean and simple' },
    { value: 'creative', label: 'Creative', description: 'Bold and colorful' },
    { value: 'executive', label: 'Executive', description: 'Elegant sidebar layout' },
    { value: 'technical', label: 'Technical', description: 'Terminal-style for developers' },
    { value: 'compact', label: 'Compact', description: 'Space-efficient' },
    { value: 'cyberpunk', label: 'Cyberpunk', description: 'Futuristic tech aesthetic' },
    { value: 'corporate', label: 'Corporate', description: 'Fortune 500 style' },
    { value: 'consulting', label: 'Consulting', description: 'McKinsey/BCG style' },
    { value: 'academic', label: 'Academic', description: 'Scholarly design' },
    { value: 'classicats', label: 'Classic ATS', description: 'ATS-optimized, r/EngineeringResumes favorite' },
    { value: 'sidebarpro', label: 'Sidebar Pro', description: 'Two-column minimalist design' },
    { value: 'amazonlp', label: 'Leadership Focused', description: 'Leadership principles & metrics focused' },
    { value: 'googleswe', label: 'FAANG SWE', description: 'Clean, accomplishment-focused' },
    { value: 'atsoptimized', label: 'ATS Optimized', description: 'Maximum ATS compatibility' },
    { value: 'hybridats', label: 'Hybrid ATS', description: 'ATS-friendly + visually appealing' },
    { value: 'metrics', label: 'Metrics Focused', description: 'Emphasizes numbers & impact' },
    { value: 'simpleats', label: 'Simple ATS', description: 'Ultra-simple, highest parse rate' },
  ];

  const renderTemplate = (theme: ResumeTheme) => {
    switch (theme) {
      case 'modern':
        return <ModernTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'minimal':
        return <MinimalTemplate content={demoResumeContent} />;
      case 'creative':
        return <CreativeTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'executive':
        return <ExecutiveTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'technical':
        return <TechnicalTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'compact':
        return <CompactTemplate content={demoResumeContent} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'corporate':
        return <CorporateTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'consulting':
        return <ConsultingTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'academic':
        return <AcademicTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'classicats':
        return <ClassicATSTemplate content={demoResumeContent} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={demoResumeContent} />;
      case 'googleswe':
        return <FAANGSWETemplate content={demoResumeContent} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={demoResumeContent} />;
      case 'hybridats':
        return <HybridATSTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'metrics':
        return <MetricsTemplate content={demoResumeContent} colorScheme={colorScheme} />;
      case 'simpleats':
        return <SimpleATSTemplate content={demoResumeContent} />;
      case 'professional':
      default:
        return <ProfessionalTemplate content={demoResumeContent} colorScheme={colorScheme} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-sky-600 px-6 py-6 border-b border-blue-800/50 shadow-xl overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href={fromDashboard ? "/dashboard" : "/"}
                  className="inline-flex items-center justify-center w-8 h-8 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/30"
                  aria-label="Go back"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </Link>
                <h1 className="text-3xl font-bold text-white tracking-tight">Resume256 Demo</h1>
              </div>
              <p className="text-blue-100 text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                Choose from {TEMPLATE_METADATA.length} professional templates • Click to preview • Download as PDF
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-white/80 text-sm">
              <div className="px-3 py-1.5 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <span className="font-semibold text-white">{TEMPLATE_METADATA.length}</span> Templates
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Download Button */}
      <DemoPdfDownload selectedTheme={selectedTheme} colorScheme={colorScheme} />

      {/* Main Content - Vertical Layout */}
      <div className="flex h-[calc(100vh-120px)]">
        {/* Left Sidebar - Vertical Template Scroller */}
        <div className="w-72 flex-shrink-0 border-r border-gray-200 bg-white/50 backdrop-blur-sm">
          <TemplatePreviewGrid
            selectedTheme={selectedTheme}
            onSelectTheme={setSelectedTheme}
            vertical={true}
          />
        </div>

        {/* Right Side - Template Preview */}
        <div className="flex-1 overflow-auto bg-gray-100">
          <div className="p-8">
            {/* Template Info Panel */}
            <div className="max-w-4xl mx-auto mb-6">
              <TemplateInfoPanel theme={selectedTheme} />
            </div>

            {/* Color Scheme Picker */}
            <div className="mb-6 max-w-4xl mx-auto">
              <ColorSchemePicker
                templateTheme={selectedTheme}
                selectedScheme={colorScheme}
                onSchemeChange={setColorScheme}
              />
            </div>

            {/* Template Preview */}
            <div className="flex items-center justify-center">
              {renderTemplate(selectedTheme)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PublicDemoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <Loading size="lg" color="text-gray-600 dark:text-gray-400" />
      </div>
    }>
      <DemoPageContent />
    </Suspense>
  );
}

