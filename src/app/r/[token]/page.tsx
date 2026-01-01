'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { ResumeContent } from '@/lib/types';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useResumeEncryption } from '@/lib/hooks/resume-viewer/use-resume-encryption';
import { useResumeViewer } from '@/lib/hooks/resume-viewer/use-resume-viewer';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { Suspense, useState, useEffect } from 'react';
import React from 'react';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import { ResumeLoadingState } from '@/components/ui/loaders/ResumeLoadingState';
import DownloadButton from '@/components/ui/primitives/DownloadButton';

export default function PublicResumePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { encryptionKey, isLoading: keyLoading } = useEncryption();
  const isPreview = searchParams.get('preview') === 'true';

  // Encryption key management
  const { urlKey, urlKeyReady, getEncryptionKey, getEncryptionKeyForPdf } = useResumeEncryption({
    isPreview,
    masterEncryptionKey: encryptionKey,
  });

  // Resume fetching and decryption
  const { resume, loading, error, errorMessage } = useResumeViewer({
    token: params.token as string,
    isPreview,
    urlKeyReady,
    keyLoading,
    getEncryptionKey,
  });

  // Delayed loading state to prevent flashing on fast loads
  const [showLoading, setShowLoading] = useState(false);
  const isLoading = loading || (isPreview && keyLoading);

  useEffect(() => {
    if (isLoading) {
      // Only show loading UI if it takes longer than 200ms
      const timer = setTimeout(() => setShowLoading(true), 200);
      return () => clearTimeout(timer);
    } else {
      setShowLoading(false);
    }
  }, [isLoading]);

  // Hide scrollbar on this page
  useEffect(() => {
    document.documentElement.classList.add('hide-scrollbar');
    return () => {
      document.documentElement.classList.remove('hide-scrollbar');
    };
  }, []);

  // Get encryption key for PDF download when resume loads
  const pdfEncryptionKey = resume ? (urlKey || null) : null;

  // For preview mode, we need to export the master key
  const [exportedMasterKey, setExportedMasterKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (resume && isPreview && encryptionKey && !urlKey) {
      getEncryptionKeyForPdf().then(setExportedMasterKey);
    }
  }, [resume, isPreview, encryptionKey, urlKey, getEncryptionKeyForPdf]);

  const finalEncryptionKey = pdfEncryptionKey || exportedMasterKey || '';

  const { downloading, downloadPdf } = usePdfDownload({
    resumeToken: params.token as string,
    resumeTitle: resume?.title || 'resume',
    encryptionKey: finalEncryptionKey,
    isPreview,
    onError: (message) => alert(message),
  });

  // Show unified loading state (only after delay)
  if (showLoading) {
    return <ResumeLoadingState stage="fetching" message="Loading your resume..." />;
  }

  // If still loading but haven't shown loading UI yet (within 200ms delay), show minimal background
  if (isLoading) {
    return <div className="min-h-screen bg-background" />;
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {errorMessage ? '⚠️ Error' : 'Resume Not Found'}
          </h1>
          <p className="text-muted">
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
    const animationEnabled = resume?.animation_enabled ?? true;

    return (
      <Suspense fallback={
        <div className="fixed inset-0 z-40">
          <ResumeLoadingState stage="fetching" message="Rendering template..." />
        </div>
      }>
        {React.createElement(getTemplateComponent(theme), {
          content,
          colorScheme,
          animationEnabled
        })}
      </Suspense>
    );
  };

  return (
    <div className="min-h-screen bg-background py-8 transition-colors print:bg-white print:py-0">
      {/* Floating Action Buttons - Hidden when printing */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 print:hidden">
        <DownloadButton
          onClick={downloadPdf}
          disabled={!finalEncryptionKey}
          downloading={downloading}
        />
      </div>

      {/* Resume Content */}
      <div className="px-4 print:px-0">{renderTemplate()}</div>
    </div>
  );
}

