'use client';

import { Suspense, createElement } from 'react';
import { useSearchParams } from 'next/navigation';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import { ResumeTheme } from '@/lib/types';
import { getDemoContentForTemplate, getPersonaContent, type DemoPersona } from '@/features/resume/data/demo-personas';
import { getFontById, type FontId, getAllFontClassNames } from '@/lib/fonts';

function PDFRenderDemoContent() {
  const searchParams = useSearchParams();

  // Decode obfuscated params (new format) or fall back to legacy params
  const encodedData = searchParams.get('d');
  let theme: ResumeTheme = 'professional';
  let colorScheme: string | undefined;
  let fontId: FontId = 'inter';
  let persona: DemoPersona | null = null;
  let isPreview = false;

  if (encodedData) {
    try {
      // Reverse the string after Base64 decode to get original JSON
      const reversed = atob(encodedData);
      const json = reversed.split('').reverse().join('');
      const decoded = JSON.parse(json);
      theme = decoded.t || 'professional';
      colorScheme = decoded.c;
      fontId = decoded.f || 'inter';
      persona = decoded.p || null;
      isPreview = !!decoded.v;
    } catch {
      // Invalid encoded data, use defaults
    }
  } else {
    // Legacy format support
    theme = (searchParams.get('theme') || 'professional') as ResumeTheme;
    colorScheme = searchParams.get('colorScheme') ?? undefined;
    fontId = (searchParams.get('font') || 'inter') as FontId;
    persona = searchParams.get('persona') as DemoPersona | null;
    isPreview = searchParams.get('preview') === 'true';
  }

  const content = persona
    ? getPersonaContent(persona)
    : getDemoContentForTemplate(theme);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Demo Resume</title>
        <script async src="https://cdn.tailwindcss.com" suppressHydrationWarning></script>
        <style suppressHydrationWarning dangerouslySetInnerHTML={{
          __html: `
            * { box-sizing: border-box; }
            html, body { margin: 0; padding: 0; background: white; font-family: system-ui, -apple-system, sans-serif; }
            @media (prefers-color-scheme: dark) {
              html, body { background: #2d2d32; }
            }
            body { width: fit-content; height: fit-content; }
            #resume-content { width: 210mm !important; max-width: 210mm !important; margin: 0 !important; box-shadow: none !important; overflow: visible !important; }
            #resume-content a { color: inherit; text-decoration: underline; }
            @media print { html, body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } #resume-content a { color: inherit !important; text-decoration: underline !important; } }
          `
        }} />
        {isPreview && (
          <style suppressHydrationWarning dangerouslySetInnerHTML={{
            __html: `
              html {
                background-color: white;
                display: flex;
                justify-content: center;
                min-height: 100vh;
                padding: 40px 0;
              }
              @media (prefers-color-scheme: dark) {
                html {
                  background-color: #2d2d32;
                }
              }
              body {
                background: white;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
              }
            `
          }} />
        )}
      </head>
      <body suppressHydrationWarning className={getAllFontClassNames()}>
        <div className={getFontById(fontId).className} style={{ fontFamily: `var(${getFontById(fontId).variable})` }}>
          {createElement(getTemplateComponent(theme), {
            content,
            colorScheme,
            animationEnabled: true
          })}
        </div>
      </body>
    </html>
  );
}

export default function PDFRenderDemoPage() {
  return (
    <Suspense fallback={
      <html lang="en">
        <body>
          <div>Loading...</div>
        </body>
      </html>
    }>
      <PDFRenderDemoContent />
    </Suspense>
  );
}
