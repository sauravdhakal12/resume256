'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { ResumeTheme, ResumeContent } from '@/lib/types';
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
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useResumeEncryption } from '@/lib/hooks/resume-viewer/use-resume-encryption';
import { useResumeViewer } from '@/lib/hooks/resume-viewer/use-resume-viewer';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { useEffect, useState } from 'react';

export default function PublicResumePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { encryptionKey, isLoading: keyLoading } = useEncryption();
  const isPreview = searchParams.get('preview') === 'true';

  // Encryption key management
  const { urlKey, urlKeyReady, getEncryptionKey, getEncryptionKeyForPdf } = useResumeEncryption({
    isPreview,
    masterEncryptionKey: encryptionKey,
    keyLoading,
  });

  // Resume fetching and decryption
  const { resume, loading, error, errorMessage } = useResumeViewer({
    token: params.token as string,
    isPreview,
    urlKeyReady,
    keyLoading,
    getEncryptionKey,
  });

  // PDF download with encryption key
  const [pdfEncryptionKey, setPdfEncryptionKey] = useState<string>('');

  useEffect(() => {
    if (resume) {
      getEncryptionKeyForPdf().then((key) => {
        if (key) setPdfEncryptionKey(key);
      });
    }
  }, [resume, getEncryptionKeyForPdf]);

  const { downloading, downloadPdf } = usePdfDownload({
    resumeToken: params.token as string,
    resumeTitle: resume?.title || 'resume',
    encryptionKey: pdfEncryptionKey,
    onError: (message) => alert(message),
  });

  if (loading || (isPreview && keyLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-gray-600 dark:text-gray-400">
          {keyLoading ? 'Loading encryption key...' : 'Loading resume...'}
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {errorMessage ? '⚠️ Error' : 'Resume Not Found'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {errorMessage || 'The resume you\'re looking for doesn\'t exist or has been removed.'}
          </p>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    const theme = resume?.theme || 'professional';
    const content = resume.content as unknown as ResumeContent;
    const colorScheme = resume?.color_scheme || undefined;
    switch (theme) {
      case 'modern':
        return <ModernTemplate content={content} colorScheme={colorScheme} />;
      case 'minimal':
        return <MinimalTemplate content={content} />;
      case 'creative':
        return <CreativeTemplate content={content} colorScheme={colorScheme} />;
      case 'executive':
        return <ExecutiveTemplate content={content} colorScheme={colorScheme} />;
      case 'technical':
        return <TechnicalTemplate content={content} colorScheme={colorScheme} />;
      case 'compact':
        return <CompactTemplate content={content} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={content} colorScheme={colorScheme} />;
      case 'corporate':
        return <CorporateTemplate content={content} colorScheme={colorScheme} />;
      case 'consulting':
        return <ConsultingTemplate content={content} colorScheme={colorScheme} />;
      case 'academic':
        return <AcademicTemplate content={content} colorScheme={colorScheme} />;
      case 'classicats':
        return <ClassicATSTemplate content={content} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={content} colorScheme={colorScheme} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={content} />;
      case 'googleswe':
        return <FAANGSWETemplate content={content} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={content} />;
      case 'hybridats':
        return <HybridATSTemplate content={content} colorScheme={colorScheme} />;
      case 'metrics':
        return <MetricsTemplate content={content} colorScheme={colorScheme} />;
      case 'simpleats':
        return <SimpleATSTemplate content={content} />;
      case 'professional':
      default:
        return <ProfessionalTemplate content={content} colorScheme={colorScheme} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors print:bg-white print:py-0">
      {/* Floating Action Buttons - Hidden when printing */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 print:hidden">
        <button
          onClick={downloadPdf}
          disabled={downloading}
          className="group relative bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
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
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {downloading ? "Generating PDF..." : "Download PDF"}
          </span>
        </button>
      </div>

      {/* Resume Content */}
      <div className="px-4 print:px-0">{renderTemplate()}</div>
    </div>
  );
}

