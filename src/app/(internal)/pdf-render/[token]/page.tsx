'use client';

import { Suspense, useEffect, useState, createElement } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import { ResumeContent, ResumeTheme } from '@/lib/types';

interface ResumeData {
  content: ResumeContent;
  theme: ResumeTheme;
  colorScheme?: string | null;
}

function PDFRenderContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const token = params.token as string;
  const key = searchParams.get('key');

  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchResume() {
      try {
        if (!key) {
          setError('Encryption key required');
          return;
        }

        const url = `/api/pdf-render/${token}?key=${encodeURIComponent(key)}`;
        const response = await fetch(url);

        if (!response.ok) {
          const errorData = await response.json();
          setError(errorData.error || 'Failed to load resume');
          return;
        }

        const data = await response.json();
        setResumeData(data);
      } catch (err) {
        console.error('Error fetching resume:', err);
        setError('Failed to load resume');
      }
    }

    fetchResume();
  }, [token, key]);

  if (error) {
    return (
      <html lang="en">
        <body>
          <div>{error}</div>
        </body>
      </html>
    );
  }

  if (!resumeData) {
    return (
      <html lang="en">
        <body>
          <div>Loading...</div>
        </body>
      </html>
    );
  }

  const { content, theme, colorScheme } = resumeData;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Resume</title>
        <script async src="https://cdn.tailwindcss.com" suppressHydrationWarning></script>
        <style suppressHydrationWarning dangerouslySetInnerHTML={{
          __html: `
            * { box-sizing: border-box; }
            html, body { margin: 0; padding: 0; background: white; font-family: system-ui, -apple-system, sans-serif; }
            body { width: fit-content; height: fit-content; }
            #resume-content { width: 210mm !important; max-width: 210mm !important; margin: 0 !important; box-shadow: none !important; overflow: visible !important; }
            #resume-content a { color: inherit; text-decoration: underline; }
            @media print { html, body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } #resume-content a { color: inherit !important; text-decoration: underline !important; } }
          `
        }} />
      </head>
      <body suppressHydrationWarning>
        {createElement(getTemplateComponent(theme), {
          content,
          colorScheme: colorScheme || undefined,
          animationEnabled: false
        })}
      </body>
    </html>
  );
}

export default function PDFRenderPage() {
  return (
    <Suspense fallback={
      <html lang="en">
        <body>
          <div>Loading...</div>
        </body>
      </html>
    }>
      <PDFRenderContent />
    </Suspense>
  );
}

