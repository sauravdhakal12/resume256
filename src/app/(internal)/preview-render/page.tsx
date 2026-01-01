'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import Loading from '@/components/ui/loaders/Loading';

const PAGE_WIDTH_PX = 794; // ~210mm at 96dpi

export default function PreviewRenderPage() {
  const [resumeData, setResumeData] = useState<ResumeContent | null>(null);
  const [theme, setTheme] = useState<string>('professional');
  const [colorScheme, setColorScheme] = useState<string | null>(null);
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(true);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Listen for messages from parent window or opener
    const handleMessage = (event: MessageEvent) => {
      // SECURITY: Validate origin to prevent malicious sites from sending data
      const allowedOrigins = [
        window.location.origin, // Same origin (most common case)
        process.env.NEXT_PUBLIC_APP_URL, // Production URL if different
      ].filter(Boolean); // Remove undefined values

      if (!allowedOrigins.includes(event.origin)) {
        console.warn('Rejected postMessage from unauthorized origin:', event.origin);
        return;
      }

      if (event.data.type === 'SET_RESUME') {
        setResumeData(event.data.payload.content);
        setTheme(event.data.payload.theme || 'professional');
        setColorScheme(event.data.payload.colorScheme || null);
        setAnimationEnabled(event.data.payload.animationEnabled ?? true);
      }
    };

    window.addEventListener('message', handleMessage);

    // Notify parent/opener that preview is ready
    // For iframe: window.parent !== window
    // For popup: window.opener exists
    if (window.parent !== window) {
      // SECURITY: Send to same origin only, not wildcard
      window.parent.postMessage({ type: 'PREVIEW_READY' }, window.location.origin);
    } else if (window.opener) {
      // For popup windows, notify the opener
      window.opener.postMessage({ type: 'PREVIEW_READY' }, window.location.origin);
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  useEffect(() => {
    const recompute = () => {
      // Use iframe viewport width to compute scale exactly; no extra padding
      const w = document.documentElement.clientWidth || window.innerWidth;
      const target = Math.min(1, w / PAGE_WIDTH_PX);
      setScale(Number.isFinite(target) && target > 0 ? target : 1);
    };
    recompute();
    window.addEventListener('resize', recompute);
    return () => window.removeEventListener('resize', recompute);
  }, []);

  if (!resumeData) {
    return (
      <div className="min-h-screen bg-white" style={{ background: 'white' }}>
        <style jsx global>{`
          html, body, #__next { background: white !important; margin: 0; height: 100%; }
        `}</style>
      </div>
    );
  }

  // Render template using React.createElement to avoid "component created during render" error
  return (
    <div className="min-h-screen bg-white" style={{ background: 'white' }}>
      <style jsx global>{`
        html, body, #__next { background: white !important; margin: 0; height: 100%; }
      `}</style>
      <div className="w-full flex justify-center">
        {/* Outer wrapper uses the scaled width so layout matches the visual size (prevents clipping) */}
        <div style={{ width: PAGE_WIDTH_PX * scale }}>
          <Suspense fallback={
            <div className="flex items-center justify-center" style={{ width: PAGE_WIDTH_PX * scale, minHeight: '100vh' }}>
              <Loading size="md" />
            </div>
          }>
            <div
              style={{
                width: PAGE_WIDTH_PX,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              {React.createElement(getTemplateComponent(theme as ResumeTheme), {
                content: resumeData,
                colorScheme: colorScheme || undefined,
                animationEnabled,
              })}
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  );
}

