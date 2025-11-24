import { useState, useCallback } from 'react';

interface UsePdfDownloadOptions {
  resumeToken: string;
  resumeTitle: string;
  encryptionKey?: string;
  isPreview?: boolean;
  onError?: (message: string) => void;
}

/**
 * Hook for handling PDF download functionality
 * Shared between Resume Editor and Resume Viewer pages
 */
export function usePdfDownload({
  resumeToken,
  resumeTitle,
  encryptionKey,
  isPreview = false,
  onError,
}: UsePdfDownloadOptions) {
  const [downloading, setDownloading] = useState(false);

  const sanitizeFilename = (name: string) => {
    return name
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, '') // Remove invalid characters
      .replace(/\s+/g, '_') // Replace spaces with underscores
      .substring(0, 200); // Limit length
  };

  const downloadPdf = useCallback(async () => {
    if (!resumeToken || downloading) return;

    setDownloading(true);
    try {
      // Build URL with encryption key and preview flag if available
      const params = new URLSearchParams();
      if (encryptionKey) {
        params.append('key', encodeURIComponent(encryptionKey));
      }
      if (isPreview) {
        params.append('preview', 'true');
      }
      const url = `/api/public/resume/${resumeToken}/pdf${params.toString() ? `?${params.toString()}` : ''}`;

      // Fetch PDF as blob for Safari compatibility
      // Safari has issues with direct link downloads and can corrupt PDFs
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = blobUrl;

      const filename = sanitizeFilename(resumeTitle || 'resume');
      link.download = `${filename}.pdf`;

      // Chrome requires the link to be in the document
      link.style.display = 'none';
      document.body.appendChild(link);

      // Trigger download
      link.click();

      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);

      // Reset loading state - the actual work (fetching PDF) is done
      setDownloading(false);
    } catch (e) {
      console.error('Error downloading PDF:', e);
      if (onError) {
        onError('Failed to download PDF');
      }
      setDownloading(false);
    }
  }, [resumeToken, encryptionKey, isPreview, resumeTitle, downloading, onError]);

  return {
    downloading,
    downloadPdf,
  };
}

