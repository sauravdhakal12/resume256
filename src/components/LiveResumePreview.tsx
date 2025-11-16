'use client';

import { useEffect, useState, useRef, useMemo } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import Loading from './Loading';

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
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize message payload to avoid object recreation on every render
  const messagePayload = useMemo(() => ({
    type: 'SET_RESUME' as const,
    payload: { content, theme, colorScheme },
  }), [content, theme, colorScheme]);

  // Send resume data to iframe whenever content, theme, or colorScheme changes (debounced)
  useEffect(() => {
    if (!iframeRef.current || !content || !isReady) return;

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Debounce updates to reduce postMessage frequency during rapid changes
    debounceTimerRef.current = setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(messagePayload, '*');
    }, 150); // 150ms debounce for smooth typing without lag

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [messagePayload, isReady]);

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

