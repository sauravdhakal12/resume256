import { ResumeDatabase } from '@/lib/db/client';
import { decryptResume, importKeyFromBase64 } from '@/lib/crypto/encryption';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ key?: string; pdf?: string }>;
}

export default async function PDFRenderPage({ params, searchParams }: PageProps) {
  const { token } = await params;
  const { key, pdf } = await searchParams;

  const resume = await ResumeDatabase.getResumeByToken(token);

  if (!resume || resume.is_archived) {
    notFound();
  }

  let content: ResumeContent;

  // If resume is encrypted, decrypt it
  if (resume.is_encrypted) {
    if (!key) {
      return <div>Encryption key required</div>;
    }

    try {
      // URL decode the key to handle special characters like + and /
      const decodedKey = decodeURIComponent(key);
      const cryptoKey = await importKeyFromBase64(decodedKey);
      
      // Decrypt both title and content
      const encryptedTitle = {
        ciphertext: resume.title,
        iv: resume.title_iv || '',
      };
      const encryptedContent = {
        ciphertext: typeof resume.content === 'string' ? resume.content : JSON.stringify(resume.content),
        iv: resume.content_iv || '',
      };
      
      const decrypted = await decryptResume(encryptedTitle, encryptedContent, cryptoKey);
      content = decrypted.content;
    } catch (error) {
      console.error('Error decrypting resume:', error);
      return <div>Failed to decrypt resume</div>;
    }
  } else {
    content = resume.content as ResumeContent;
  }

  // Render the appropriate template
  const theme = (resume.theme || 'professional') as ResumeTheme;
  let templateComponent;

  switch (theme) {
    case 'modern':
      templateComponent = <ModernTemplate content={content} />;
      break;
    case 'minimal':
      templateComponent = <MinimalTemplate content={content} />;
      break;
    case 'creative':
      templateComponent = <CreativeTemplate content={content} />;
      break;
    case 'executive':
      templateComponent = <ExecutiveTemplate content={content} />;
      break;
    case 'technical':
      templateComponent = <TechnicalTemplate content={content} />;
      break;
    case 'compact':
      templateComponent = <CompactTemplate content={content} />;
      break;
    case 'professional':
    default:
      templateComponent = <ProfessionalTemplate content={content} />;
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

            /* Print-specific styles */
            @media print {
              html, body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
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

