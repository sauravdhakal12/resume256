'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { useResumeEncryption } from '@/lib/hooks/resume-viewer/use-resume-encryption';
import { useResumeViewer } from '@/lib/hooks/resume-viewer/use-resume-viewer';
import { usePdfDownload } from '@/lib/hooks/common/use-pdf-download';
import { Suspense, useCallback } from 'react';
import React from 'react';
import { getTemplateComponent } from '@/lib/template-registry';
import { ResumeLoadingState } from '@/components/common/ResumeLoadingState';
import DownloadButton from '@/components/common/DownloadButton';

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

  // Show loading state
  if (loading || (isPreview && keyLoading)) {
    const stage = isPreview && keyLoading ? 'encryption' : 'fetching';
    return <ResumeLoadingState stage={stage} />;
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

    return (
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="animate-pulse text-muted">Loading template...</div>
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

