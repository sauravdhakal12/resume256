'use client';

import { useEffect, useState, useRef } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';

interface LiveResumePreviewProps {
  content: ResumeContent;
  theme: ResumeTheme;
  resumeToken?: string;
  encryptionKey?: string;
  resumeTitle?: string;
}

export default function LiveResumePreview({
  content,
  theme,
  resumeToken,
  encryptionKey,
  resumeTitle = 'resume',
}: LiveResumePreviewProps) {
  const [isReady, setIsReady] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Send resume data to iframe whenever content or theme changes
  useEffect(() => {
    if (!iframeRef.current || !content || !isReady) return;

    const message = {
      type: 'SET_RESUME',
      payload: {
        content,
        theme,
      },
    };

    iframeRef.current.contentWindow?.postMessage(message, '*');
  }, [content, theme, isReady]);

  // Listen for iframe ready message
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'PREVIEW_READY') {
        setIsReady(true);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleDownload = async () => {
    if (!resumeToken) return;
    setIsDownloading(true);
    try {
      const url = `/api/public/resume/${resumeToken}/pdf${
        encryptionKey ? `?key=${encodeURIComponent(encryptionKey)}` : ''
      }`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to generate PDF');
      const blob = await res.blob();
      const dlUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `${resumeTitle}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(dlUrl);
    } catch (e) {
      console.error('Error downloading PDF:', e);
      alert('Failed to download PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Controls */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Live Preview • Updates in real-time
          </div>
          {resumeToken && (
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isDownloading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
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
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Generating PDF...
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download PDF
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Preview iframe */}
      <div className="flex-1 overflow-hidden">
        <iframe
          ref={iframeRef}
          src="/preview-render"
          className="w-full h-full border-0"
          title="Resume Preview"
        />
      </div>
    </div>
  );
}

