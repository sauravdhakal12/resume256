'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';
import { ResumeTheme } from '@/lib/types';
import { demoResumeContent } from '@/lib/demo-resumes';

function PDFRenderDemoContent() {
  const searchParams = useSearchParams();
  const themeParam = searchParams.get('theme');
  const colorScheme = searchParams.get('colorScheme') ?? undefined;
  const theme = (themeParam || 'professional') as ResumeTheme;

  const content = demoResumeContent;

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
      templateComponent = <ProfessionalTemplate content={content} colorScheme={colorScheme} />;
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Demo Resume</title>
        <script src="https://cdn.tailwindcss.com" suppressHydrationWarning></script>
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
