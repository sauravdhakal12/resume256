'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useResumeEncryption } from '@/lib/hooks/resume-viewer/use-resume-encryption';
import { useResumeViewer } from '@/lib/hooks/resume-viewer/use-resume-viewer';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { useEffect, useState, Suspense } from 'react';
import React from 'react';
import { getTemplateComponent } from '@/lib/template-registry';
import { ResumeLoadingState } from '@/components/common/ResumeLoadingState';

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

  // Determine loading stage for progressive UI
  if (loading || (isPreview && keyLoading)) {
    let stage: 'auth' | 'encryption' | 'fetching' | 'decrypting' = 'fetching';
    
    if (isPreview && keyLoading) {
      stage = 'encryption';
    } else if (loading && !resume) {
      stage = 'fetching';
    } else if (loading && resume) {
      stage = 'decrypting';
    }
    
    return <ResumeLoadingState stage={stage} />;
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

    return (
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="animate-pulse text-gray-400">Loading template...</div>
        </div>
      }>
        {React.createElement(getTemplateComponent(theme), {
          content,
          colorScheme
        })}
      </Suspense>
    );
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

