'use client';

import React, { useCallback, useState, useEffect, Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { getRandomDemoContentForTemplate, getPersonaDisplayName, type DemoPersona } from '@/lib/demo-personas';
import Loading from '@/components/common/Loading';
import HorizontalColorSchemePicker from '@/components/theming/HorizontalColorSchemePicker';
import HorizontalFontPicker from '@/components/theming/HorizontalFontPicker';
import { TEMPLATE_COLOR_CONFIGS } from '@/lib/resume-colors';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import { getTemplateComponent } from '@/lib/template-registry';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import NavigationHeader from '@/components/marketing/NavigationHeader';
import TemplatePreviewGrid from '@/components/templates/components/TemplatePreviewGrid';
import TemplateInfoPanel from '@/components/templates/components/TemplateInfoPanel';
import { Feature, isFeatureEnabled } from '@/lib/config/features';
import MobileNotSupported from '@/components/dashboard/MobileNotSupported';
import { getFontById, type FontId, getAllFontClassNames } from '@/lib/fonts';

function DemoFloatingControls({ selectedTheme, colorScheme, selectedFont, currentPersona }: { selectedTheme: ResumeTheme; colorScheme: string; selectedFont: string; currentPersona?: DemoPersona }) {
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

  const handlePreview = useCallback(() => {
    // Use short keys and reverse string to make decoding non-obvious
    const params = {
      t: selectedTheme,
      c: colorScheme || undefined,
      f: selectedFont || undefined,
      p: currentPersona || undefined,
      v: 1,
    };
    const json = JSON.stringify(params);
    const reversed = json.split('').reverse().join('');
    const encoded = btoa(reversed);

    window.open(`/pdf-render/demo?d=${encoded}`, '_blank');
  }, [selectedTheme, colorScheme, selectedFont, currentPersona]);

  return (
    <div className="fixed top-32 right-6 z-50 flex flex-col gap-3">
      {isFeatureEnabled(Feature.PDF_DEMO) && (
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="group relative bg-brand-primary hover:bg-brand-primary-hover text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          aria-label={downloading ? "Generating PDF..." : "Download PDF"}
          title="Download PDF"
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
        </button>
      )}

      <button
        onClick={handlePreview}
        className="group relative bg-white hover:bg-gray-50 text-gray-700 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-border"
        aria-label="Preview in new tab"
        title="Preview in new tab"
      >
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
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      </button>
    </div>
  );
}

function DemoPageContent() {
  const searchParams = useSearchParams();
  const fromDashboard = searchParams.get('from') === 'dashboard';
  const [selectedTheme, setSelectedTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('');
  const [selectedFont, setSelectedFont] = useState<FontId>('inter');
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Store random persona content for each template (generated once on mount)
  const [personaCache, setPersonaCache] = useState<Record<string, { content: ResumeContent; persona: DemoPersona }>>({});

  // Generate random personas for all templates on initial mount
  useEffect(() => {
    const cache: Record<string, { content: ResumeContent; persona: DemoPersona }> = {};
    TEMPLATE_METADATA.forEach(({ value }) => {
      cache[value] = getRandomDemoContentForTemplate(value);
    });
    setPersonaCache(cache);
  }, []);

  // Get content for current theme (from cache or generate new)
  const currentPersonaData = useMemo(() => {
    return personaCache[selectedTheme] || getRandomDemoContentForTemplate(selectedTheme);
  }, [personaCache, selectedTheme]);

  // Update color scheme when theme changes
  useEffect(() => {
    const config = TEMPLATE_COLOR_CONFIGS[selectedTheme];
    if (config.supportsCustomColors && config.defaultScheme) {
      setColorScheme(config.defaultScheme);
    } else {
      setColorScheme(TEMPLATE_COLOR_CONFIGS['professional'].defaultScheme || '');
    }
  }, [selectedTheme]);

  // Scroll to top when theme changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedTheme]);

  // Themes array removed - using TEMPLATE_METADATA imported at top

  const renderTemplate = (theme: ResumeTheme) => {
    const TemplateComponent = getTemplateComponent(theme);
    const personaData = personaCache[theme] || getRandomDemoContentForTemplate(theme);
    const currentFont = getFontById(selectedFont);

    return (
      <Suspense fallback={
        <div className="w-full h-[1056px] flex items-center justify-center bg-transparent rounded-lg shadow-sm">
          <Loading size="lg" color="text-brand-primary" />
        </div>
      }>
        <div className={currentFont.className} style={{ fontFamily: `var(${currentFont.variable})` }}>
          <TemplateComponent content={personaData.content} colorScheme={colorScheme} animationEnabled={true} />
        </div>
      </Suspense>
    );
  };

  return (
    <MobileNotSupported
      title="Desktop Required"
      message="Resume256 demo is optimized for desktop viewing. Please access this page from a desktop or laptop computer to explore our resume templates."
    >
      <div className="min-h-screen bg-gradient-to-br from-white via-brand-accent/5 to-brand-accent/5 dark:from-[#2d2d32] dark:via-[#2d2d32] dark:to-[#2d2d32]">
        {/* Header */}
        <NavigationHeader
          title="Resume256 Demo"
          backHref={fromDashboard ? "/dashboard" : "/"}
          rightContent={
            <div className="text-white/80 text-sm">
              <div className="px-3 py-1.5 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <span className="font-bold text-white">{TEMPLATE_METADATA.length}</span> Templates
              </div>
            </div>
          }
        />

        {/* Floating Controls */}
        <DemoFloatingControls
          selectedTheme={selectedTheme}
          colorScheme={colorScheme}
          selectedFont={selectedFont}
          currentPersona={currentPersonaData.persona}
        />

        {/* Main Content - Vertical Layout */}
        <div className="flex h-[calc(100vh-120px)]">
          {/* Left Sidebar - Vertical Template Scroller */}
          <div className="w-72 flex-shrink-0 border-r border-border bg-surface/50 backdrop-blur-sm">
            <TemplatePreviewGrid
              selectedTheme={selectedTheme}
              onSelectTheme={setSelectedTheme}
              vertical={true}
              personaCache={personaCache}
            />
          </div>

          {/* Right Side - Template Preview */}
          <div ref={scrollContainerRef} className={`flex-1 overflow-auto bg-background dark:bg-[#2d2d32] ${getAllFontClassNames()}`}>
            <div className="p-8">
              {/* Customization Controls */}
              <div className="mb-6 max-w-4xl mx-auto space-y-4">
                {/* Color Scheme Picker */}
                <HorizontalColorSchemePicker
                  templateTheme={selectedTheme}
                  selectedScheme={colorScheme}
                  onSchemeChange={setColorScheme}
                />

                {/* Font Picker */}
                <HorizontalFontPicker
                  selectedFont={selectedFont}
                  onFontChange={setSelectedFont}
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
    </MobileNotSupported>
  );
}

export default function PublicDemoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-brand-accent-bg via-background to-brand-primary-bg flex items-center justify-center">
        <Loading size="lg" color="text-muted" />
      </div>
    }>
      <DemoPageContent />
    </Suspense>
  );
}

