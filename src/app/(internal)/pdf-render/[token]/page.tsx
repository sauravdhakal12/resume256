'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import ProfessionalTemplate from '@/features/resume/components/templates/definitions/ProfessionalTemplate';
import ModernTemplate from '@/features/resume/components/templates/definitions/ModernTemplate';
import MinimalTemplate from '@/features/resume/components/templates/definitions/MinimalTemplate';
import CreativeTemplate from '@/features/resume/components/templates/definitions/CreativeTemplate';
import ExecutiveTemplate from '@/features/resume/components/templates/definitions/ExecutiveTemplate';
import TechnicalTemplate from '@/features/resume/components/templates/definitions/TechnicalTemplate';
import CompactTemplate from '@/features/resume/components/templates/definitions/CompactTemplate';
import CyberpunkTemplate from '@/features/resume/components/templates/definitions/CyberpunkTemplate';
import CorporateTemplate from '@/features/resume/components/templates/definitions/CorporateTemplate';
import ConsultingTemplate from '@/features/resume/components/templates/definitions/ConsultingTemplate';
import AcademicTemplate from '@/features/resume/components/templates/definitions/AcademicTemplate';
import ClassicATSTemplate from '@/features/resume/components/templates/definitions/ClassicATSTemplate';
import SidebarProTemplate from '@/features/resume/components/templates/definitions/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/features/resume/components/templates/definitions/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/features/resume/components/templates/definitions/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/features/resume/components/templates/definitions/ATSOptimizedTemplate';
import HybridATSTemplate from '@/features/resume/components/templates/definitions/HybridATSTemplate';
import MetricsTemplate from '@/features/resume/components/templates/definitions/MetricsTemplate';
import SimpleATSTemplate from '@/features/resume/components/templates/definitions/SimpleATSTemplate';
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

  let templateComponent;
  switch (theme) {
    case 'modern':
      templateComponent = <ModernTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'minimal':
      templateComponent = <MinimalTemplate content={content} />;
      break;
    case 'creative':
      templateComponent = <CreativeTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'executive':
      templateComponent = <ExecutiveTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'technical':
      templateComponent = <TechnicalTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'compact':
      templateComponent = <CompactTemplate content={content} />;
      break;
    case 'cyberpunk':
      templateComponent = <CyberpunkTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'corporate':
      templateComponent = <CorporateTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'consulting':
      templateComponent = <ConsultingTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'academic':
      templateComponent = <AcademicTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'classicats':
      templateComponent = <ClassicATSTemplate content={content} />;
      break;
    case 'sidebarpro':
      templateComponent = <SidebarProTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'leadership':
      templateComponent = <LeadershipFocusedTemplate content={content} />;
      break;
    case 'faaangswe':
      templateComponent = <FAANGSWETemplate content={content} />;
      break;
    case 'atsoptimized':
      templateComponent = <ATSOptimizedTemplate content={content} />;
      break;
    case 'hybridats':
      templateComponent = <HybridATSTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'metrics':
      templateComponent = <MetricsTemplate content={content} colorScheme={colorScheme} />;
      break;
    case 'simpleats':
      templateComponent = <SimpleATSTemplate content={content} />;
      break;
    case 'professional':
    default:
      templateComponent = <ProfessionalTemplate content={content} colorScheme={colorScheme} animationEnabled={false} />;
  }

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
        {templateComponent}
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

