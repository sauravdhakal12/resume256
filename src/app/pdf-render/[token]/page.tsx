import { ResumeDatabase } from '@/lib/db/client';
import { decryptResume, importKeyFromBase64 } from '@/lib/crypto/encryption';
import ProfessionalTemplate from '@/components/templates/definitions/ProfessionalTemplate';
import ModernTemplate from '@/components/templates/definitions/ModernTemplate';
import MinimalTemplate from '@/components/templates/definitions/MinimalTemplate';
import CreativeTemplate from '@/components/templates/definitions/CreativeTemplate';
import ExecutiveTemplate from '@/components/templates/definitions/ExecutiveTemplate';
import TechnicalTemplate from '@/components/templates/definitions/TechnicalTemplate';
import CompactTemplate from '@/components/templates/definitions/CompactTemplate';
import CyberpunkTemplate from '@/components/templates/definitions/CyberpunkTemplate';
import CorporateTemplate from '@/components/templates/definitions/CorporateTemplate';
import ConsultingTemplate from '@/components/templates/definitions/ConsultingTemplate';
import AcademicTemplate from '@/components/templates/definitions/AcademicTemplate';
import ClassicATSTemplate from '@/components/templates/definitions/ClassicATSTemplate';
import SidebarProTemplate from '@/components/templates/definitions/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/templates/definitions/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/templates/definitions/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/templates/definitions/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/templates/definitions/HybridATSTemplate';
import MetricsTemplate from '@/components/templates/definitions/MetricsTemplate';
import SimpleATSTemplate from '@/components/templates/definitions/SimpleATSTemplate';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ key?: string; pdf?: string }>;
}

export default async function PDFRenderPage({ params, searchParams }: PageProps) {
  const { token } = await params;
  const { key, pdf } = await searchParams;

  // Try to get resume by private token first, then by share link token
  let resume = await ResumeDatabase.getResumeByToken(token);

  if (!resume) {
    // Try to get by share link token
    resume = await ResumeDatabase.getResumeByShareToken(token);
  }

  if (!resume || resume.is_archived) {
    notFound();
  }

  // All resumes are encrypted - decrypt the content
  if (!resume.title_iv || !resume.content_iv) {
    return <div>Invalid resume: missing encryption data</div>;
  }

  if (!key) {
    return <div>Encryption key required</div>;
  }

  let content: ResumeContent;

  try {
    // URL decode the key to handle special characters like + and /
    const decodedKey = decodeURIComponent(key);
    const cryptoKey = await importKeyFromBase64(decodedKey);

    // Decrypt both title and content
    const encryptedTitle = {
      ciphertext: resume.title,
      iv: resume.title_iv,
    };
    const encryptedContent = {
      ciphertext: typeof resume.content === 'string' ? resume.content : JSON.stringify(resume.content),
      iv: resume.content_iv,
    };

    const decrypted = await decryptResume(encryptedTitle, encryptedContent, cryptoKey);
    content = decrypted.content as ResumeContent;
  } catch (error) {
    console.error('Error decrypting resume:', error);
    return <div>Failed to decrypt resume</div>;
  }

  // Render the appropriate template
  const theme = (resume.theme || 'professional') as ResumeTheme;
  const colorScheme = resume.color_scheme || undefined;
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
      templateComponent = <CyberpunkTemplate content={content} />;
      break;
    case 'corporate':
      templateComponent = <CorporateTemplate content={content} />;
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
        <title>{resume.title || 'Resume'}</title>
        <script src="https://cdn.tailwindcss.com" suppressHydrationWarning></script>
        <style suppressHydrationWarning dangerouslySetInnerHTML={{
          __html: `
            * {
              box-sizing: border-box;
            }

            html, body {
              margin: 0;
              padding: 0;
              background: white;
              font-family: system-ui, -apple-system, sans-serif;
            }

            body {
              width: fit-content;
              height: fit-content;
            }

            /* Override template styles for PDF rendering */
            #resume-content {
              width: 210mm !important;
              max-width: 210mm !important;
              margin: 0 !important;
              box-shadow: none !important;
              overflow: visible !important;
            }

            /* Link styles for clickable URLs in achievements */
            #resume-content a {
              color: inherit;
              text-decoration: underline;
            }

            /* Print-specific styles */
            @media print {
              html, body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
              }
              
              #resume-content a {
                color: inherit !important;
                text-decoration: underline !important;
              }
            }
          `
        }} />
      </head>
      <body suppressHydrationWarning>
        {templateComponent}
      </body>
    </html>
  );
}

