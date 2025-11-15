'use client';

import { useEffect, useState, useRef } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';

interface LiveResumePreviewProps {
  content: ResumeContent;
  theme: ResumeTheme;
  colorScheme?: string | null;
  resumeToken?: string;
  encryptionKey?: string;
  resumeTitle?: string;
}

export default function LiveResumePreview({
  content,
  theme,
  colorScheme,
  // Moved PDF control out of preview; keep props for compatibility
  resumeToken: _resumeToken,
  encryptionKey: _encryptionKey,
  resumeTitle: _resumeTitle = 'resume',
}: LiveResumePreviewProps) {
  const [isReady, setIsReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Send resume data to iframe whenever content, theme, or colorScheme changes
  useEffect(() => {
    if (!iframeRef.current || !content || !isReady) return;

    const message = {
      type: 'SET_RESUME',
      payload: {
        content,
        theme,
        colorScheme,
      },
    };

    iframeRef.current.contentWindow?.postMessage(message, '*');
  }, [content, theme, colorScheme, isReady]);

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

  return (
    <div className="relative h-full w-full overflow-hidden">
      <iframe
        ref={iframeRef}
        src="/preview-render"
        className="w-full h-full border-0"
        title="Resume Preview"
      />
    </div>
  );
}

