'use client';

import React, { useCallback, useState } from 'react';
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
import Link from 'next/link';
import { ResumeTheme } from '@/lib/types';

function DemoPdfDownload({ selectedTheme }: { selectedTheme: ResumeTheme }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    try {
      const url = `/api/public/demo/pdf?theme=${encodeURIComponent(selectedTheme)}`;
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
      alert('Failed to download PDF');
    } finally {
      setDownloading(false);
    }
  }, [selectedTheme]);

  return (
    <div className="flex gap-2">
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-60 border border-green-700"
      >
        {downloading ? (
          <>
            <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating PDF...
          </>
        ) : (
          <>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download PDF
          </>
        )}
      </button>
    </div>
  );
}

export default function PublicDemoPage() {
  const [selectedTheme, setSelectedTheme] = useState<ResumeTheme>('professional');

  const themes: { value: ResumeTheme; label: string; description: string }[] = [
    { value: 'professional', label: 'Professional', description: 'Classic and timeless' },
    { value: 'modern', label: 'Modern', description: 'Contemporary design' },
    { value: 'minimal', label: 'Minimal', description: 'Clean and simple' },
    { value: 'creative', label: 'Creative', description: 'Bold and colorful' },
    { value: 'executive', label: 'Executive', description: 'Elegant sidebar layout' },
    { value: 'technical', label: 'Technical', description: 'Terminal-style for developers' },
    { value: 'compact', label: 'Compact', description: 'Space-efficient' },
    { value: 'cyberpunk', label: 'Cyberpunk', description: 'Futuristic tech aesthetic' },
    { value: 'anime', label: 'Anime', description: 'Anime/manga inspired' },
    { value: 'retro', label: 'Retro', description: 'Vintage 70s/80s style' },
    { value: 'neon', label: 'Neon', description: 'Bold neon colors' },
    { value: 'corporate', label: 'Corporate', description: 'Fortune 500 style' },
    { value: 'consulting', label: 'Consulting', description: 'McKinsey/BCG style' },
    { value: 'academic', label: 'Academic', description: 'Scholarly design' },
    { value: 'startup', label: 'Startup', description: 'Modern startup-friendly' },
    { value: 'classicats', label: "ClassicATS's Resume", description: 'ATS-optimized, r/EngineeringResumes favorite' },
    { value: 'sidebarpro', label: 'SidebarPro Resume', description: 'Two-column minimalist design' },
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 px-6 py-6 border-b border-blue-700 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/"
              className="inline-flex items-center text-sm text-white/80 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-md"
            >
              Sign In to Create Your Own
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Resume Templates Preview</h1>
            <p className="text-white/90 text-sm">
              Explore our 7 professional themes. Same content, different styles.
            </p>
          </div>
        </div>
      </div>

      {/* Theme Selector */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">Select Theme:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {themes.map((theme) => (
              <button
                key={theme.value}
                onClick={() => setSelectedTheme(theme.value)}
                className={`group px-4 py-3 rounded-xl text-sm font-medium transition-all border-2 ${
                  selectedTheme === theme.value
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-105'
                    : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                }`}
              >
                <div className="font-semibold">{theme.label}</div>
                <div className={`text-xs mt-0.5 ${
                  selectedTheme === theme.value ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {theme.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
              This is a preview of our resume templates
            </h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              All themes use the same demo content to showcase different design styles. 
              Sign in to create your own resume with your information and choose your favorite theme.
            </p>
          </div>
        </div>
      </div>

      {/* Template Preview */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {themes.find(t => t.value === selectedTheme)?.label} Theme
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {themes.find(t => t.value === selectedTheme)?.description}
              </p>
            </div>
            <DemoPdfDownload selectedTheme={selectedTheme} />
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            {renderTemplate(selectedTheme)}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Create Your Own Resume?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Sign in with GitHub and start building your professional resume in minutes
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center px-8 py-4 text-lg font-semibold text-blue-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Get Started Free
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="mt-4 text-sm text-blue-100">
            No credit card required • 100% Free • 7 Professional Themes
          </p>
        </div>
      </div>
    </div>
  );
}

