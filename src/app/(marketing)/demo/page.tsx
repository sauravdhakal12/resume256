'use client';

import React, { useCallback, useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { demoResumeContent } from '@/lib/demo-resumes';
import Loading from '@/components/common/Loading';
import HorizontalColorSchemePicker from '@/components/theming/HorizontalColorSchemePicker';
import { TEMPLATE_COLOR_CONFIGS } from '@/lib/resume-colors';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import { getTemplateComponent } from '@/lib/template-registry';
import { ResumeTheme } from '@/lib/types';
import NavigationHeader from '@/components/marketing/NavigationHeader';
import TemplatePreviewGrid from '@/components/templates/components/TemplatePreviewGrid';
import TemplateInfoPanel from '@/components/templates/components/TemplateInfoPanel';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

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
  const [colorScheme, setColorScheme] = useState<string>('');
  
  // Update color scheme when theme changes
  useEffect(() => {
    const config = TEMPLATE_COLOR_CONFIGS[selectedTheme];
    if (config.supportsCustomColors && config.defaultScheme) {
      setColorScheme(config.defaultScheme);
    } else {
      setColorScheme(TEMPLATE_COLOR_CONFIGS['professional'].defaultScheme || '');
    }
  }, [selectedTheme]);

  // Themes array removed - using TEMPLATE_METADATA imported at top

  const renderTemplate = (theme: ResumeTheme) => {
    const TemplateComponent = getTemplateComponent(theme);
    return (
      <Suspense fallback={
        <div className="w-full h-[1056px] flex items-center justify-center bg-transparent rounded-lg shadow-sm">
          <Loading size="lg" color="text-blue-600" />
        </div>
      }>
        <TemplateComponent content={demoResumeContent} colorScheme={colorScheme} />
      </Suspense>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      {/* Header */}
      <NavigationHeader
        title="Resume256 Demo"
        backHref={fromDashboard ? "/dashboard" : "/"}
        subtitle={`Choose from ${TEMPLATE_METADATA.length} professional templates • Click to preview`}
        rightContent={
          <div className="text-white/80 text-sm">
            <div className="px-3 py-1.5 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
              <span className="font-semibold text-white">{TEMPLATE_METADATA.length}</span> Templates
            </div>
          </div>
        }
      />

      {/* Floating Download Button - DEV mode only (controlled by PDF_DEMO feature flag) */}
      {isFeatureEnabled(Feature.PDF_DEMO) && (
        <DemoPdfDownload selectedTheme={selectedTheme} colorScheme={colorScheme} />
      )}

      {/* Main Content - Vertical Layout */}
      <div className="flex h-[calc(100vh-120px)]">
        {/* Left Sidebar - Vertical Template Scroller */}
        <div className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <TemplatePreviewGrid
            selectedTheme={selectedTheme}
            onSelectTheme={setSelectedTheme}
            vertical={true}
          />
        </div>

        {/* Right Side - Template Preview */}
        <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-800">
          <div className="p-8">
            {/* Template Info Panel */}
            <div className="max-w-4xl mx-auto mb-6">
              <TemplateInfoPanel theme={selectedTheme} />
            </div>

            {/* Horizontal Color Scheme Selector - Demo Only */}
            <div className="mb-6 max-w-4xl mx-auto">
              <HorizontalColorSchemePicker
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

