'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { Resume, ResumeTheme, ResumeContent } from '@/lib/types';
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
import { useEncryption } from '@/lib/crypto/encryption-context';
import { decryptResume, importKeyFromBase64, exportKeyToBase64 } from '@/lib/crypto/encryption';

export default function PublicResumePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { encryptionKey, isLoading: keyLoading } = useEncryption();
  const isPreview = searchParams.get('preview') === 'true';
  const [urlKey, setUrlKey] = useState<string | null>(null);
  const [urlKeyReady, setUrlKeyReady] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [viewTracked, setViewTracked] = useState(false);

  useEffect(() => {
    // Get encryption key from URL fragment (for shareable resumes)
    const hash = window.location.hash.substring(1); // Remove the '#'
    console.log('URL hash extracted:', hash ? 'present' : 'not present');
    if (hash) {
      setUrlKey(hash);
    }
    setUrlKeyReady(true);
  }, []);

  useEffect(() => {
    // Wait for URL key extraction to complete
    if (!urlKeyReady) {
      console.log('Waiting for URL key extraction...');
      return;
    }

    // For preview mode, wait for encryption key to load
    if (isPreview && keyLoading) {
      console.log('Waiting for encryption key to load...');
      return;
    }

    fetchResume();
  }, [encryptionKey, keyLoading, urlKey, urlKeyReady]);

  const trackView = async () => {
    // Only track once per page load
    if (viewTracked) {
      return;
    }

    try {
      const isPreview = searchParams.get('preview') === 'true';
      const url = `/api/public/resume/${params.token}/view${isPreview ? '?preview=true' : ''}`;

      await fetch(url, { method: 'POST' });
      setViewTracked(true);
    } catch (error) {
      // Silently fail - don't break the page if view tracking fails
      console.error('Failed to track view:', error);
    }
  };

  const fetchResume = async () => {
    try {
      // Include preview parameter if present in URL
      const isPreview = searchParams.get('preview') === 'true';
      const url = `/api/public/resume/${params.token}${isPreview ? '?preview=true' : ''}`;

      console.log('Fetching resume:', { url, isPreview, hasEncryptionKey: !!encryptionKey });

      const response = await fetch(url);
      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Resume data:', {
          has_title_iv: !!data.title_iv,
          has_content_iv: !!data.content_iv,
          has_title: !!data.title,
          has_content: !!data.content
        });

        // All resumes are encrypted - check for encryption IVs
        if (data.title_iv && data.content_iv) {
          console.log('Resume is encrypted:', {
            is_shareable: data.is_shareable,
            urlKey: urlKey ? 'present' : 'not present',
            isPreview,
            hasEncryptionKey: !!encryptionKey
          });

          let keyToUse: CryptoKey | null = null;

          // For shareable resumes, use the key from URL fragment
          if (data.is_shareable) {
            if (urlKey) {
              try {
                console.log('Using encryption key from URL fragment');
                keyToUse = await importKeyFromBase64(urlKey);
              } catch (keyError) {
                console.error('Error importing key from URL:', keyError);
                setErrorMessage('Invalid encryption key in URL. Please check the share link.');
                setError(true);
                setLoading(false);
                return;
              }
            } else {
              // Shareable resume but no key in URL
              console.error('Shareable resume requires encryption key in URL fragment');
              setErrorMessage('This resume requires an encryption key. Please use the complete share link.');
              setError(true);
              setLoading(false);
              return;
            }
          }
          // For non-shareable resumes in preview mode, use the master key from IndexedDB
          else if (isPreview) {
            if (encryptionKey) {
              console.log('Using master encryption key from IndexedDB');
              keyToUse = encryptionKey;
            } else {
              console.error('Preview mode requires master encryption key');
              setErrorMessage('Master encryption key not found. Please set up your encryption key in the admin panel.');
              setError(true);
              setLoading(false);
              return;
            }
          }
          // Non-shareable resume without preview mode - should not happen
          else {
            console.error('Non-shareable encrypted resume cannot be viewed publicly');
            setErrorMessage('This resume is private and cannot be viewed publicly.');
            setError(true);
            setLoading(false);
            return;
          }

          if (!keyToUse) {
            console.error('No encryption key available');
            setErrorMessage('No encryption key available to decrypt this resume.');
            setError(true);
            setLoading(false);
            return;
          }

          try {
            console.log('Attempting to decrypt resume...');
            const { title, content } = await decryptResume(
              { ciphertext: data.title, iv: data.title_iv },
              { ciphertext: data.content, iv: data.content_iv },
              keyToUse
            );

            console.log('Decryption successful');
            setResume({
              ...data,
              title,
              content: content as ResumeContent,
            });
          } catch (decryptError) {
            console.error('Error decrypting resume:', decryptError);
            setErrorMessage('Failed to decrypt resume. The encryption key may be incorrect.');
            setError(true);
          }
        } else {
          // All resumes should be encrypted
          console.error('Resume missing encryption data');
          setErrorMessage('Invalid resume: missing encryption data.');
          setError(true);
        }

        // Track view after successfully loading the resume
        trackView();
      } else {
        const errorData = await response.json();
        console.error('API error:', errorData);
        setErrorMessage('Resume not found or has been removed.');
        setError(true);
      }
    } catch (err) {
      console.error('Error fetching resume:', err);
      setErrorMessage('Failed to load resume. Please try again later.');
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (downloading) return; // Prevent multiple clicks

    setDownloading(true);
    try {
      // Build URL with encryption key if available
      let pdfUrl = `/api/public/resume/${params.token}/pdf`;

      // Use urlKey if available (for shareable resumes with key in URL hash)
      if (urlKey) {
        pdfUrl += `?key=${encodeURIComponent(urlKey)}`;
      }
      // For preview mode, export the master encryption key
      else if (isPreview && encryptionKey) {
        const keyBase64 = await exportKeyToBase64(encryptionKey);
        pdfUrl += `?key=${encodeURIComponent(keyBase64)}`;
      }

      // For Chrome compatibility, use a direct link approach
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = pdfUrl;

      // Sanitize filename for Chrome compatibility
      const sanitizeFilename = (name: string) => {
        return name
          .replace(/[<>:"/\\|?*\x00-\x1f]/g, '') // Remove invalid characters
          .replace(/\s+/g, '_') // Replace spaces with underscores
          .substring(0, 200); // Limit length
      };

      const filename = sanitizeFilename(resume?.title || 'resume');
      link.download = `${filename}.pdf`;

      // Chrome requires the link to be in the document
      link.style.display = 'none';
      document.body.appendChild(link);

      // Trigger download
      link.click();

      // Clean up and reset loading state after a delay
      setTimeout(() => {
        document.body.removeChild(link);
        setDownloading(false);
      }, 2000); // Keep loading state for 2 seconds to show feedback
    } catch (err) {
      console.error('Error downloading PDF:', err);
      alert('Failed to download PDF');
      setDownloading(false);
    }
  };

  if (loading || (isPreview && keyLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-gray-600 dark:text-gray-400">
          {keyLoading ? 'Loading encryption key...' : 'Loading resume...'}
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {errorMessage ? '⚠️ Error' : 'Resume Not Found'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {errorMessage || 'The resume you\'re looking for doesn\'t exist or has been removed.'}
          </p>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    const theme = resume?.theme || 'professional';
    const content = resume.content as unknown as ResumeContent;
    const colorScheme = resume?.color_scheme || undefined;
    switch (theme) {
      case 'modern':
        return <ModernTemplate content={content} colorScheme={colorScheme} />;
      case 'minimal':
        return <MinimalTemplate content={content} />;
      case 'creative':
        return <CreativeTemplate content={content} colorScheme={colorScheme} />;
      case 'executive':
        return <ExecutiveTemplate content={content} colorScheme={colorScheme} />;
      case 'technical':
        return <TechnicalTemplate content={content} colorScheme={colorScheme} />;
      case 'compact':
        return <CompactTemplate content={content} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={content} colorScheme={colorScheme} />;
      case 'corporate':
        return <CorporateTemplate content={content} colorScheme={colorScheme} />;
      case 'consulting':
        return <ConsultingTemplate content={content} colorScheme={colorScheme} />;
      case 'academic':
        return <AcademicTemplate content={content} colorScheme={colorScheme} />;
      case 'classicats':
        return <ClassicATSTemplate content={content} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={content} colorScheme={colorScheme} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={content} />;
      case 'googleswe':
        return <FAANGSWETemplate content={content} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={content} />;
      case 'hybridats':
        return <HybridATSTemplate content={content} colorScheme={colorScheme} />;
      case 'metrics':
        return <MetricsTemplate content={content} colorScheme={colorScheme} />;
      case 'simpleats':
        return <SimpleATSTemplate content={content} />;
      case 'professional':
      default:
        return <ProfessionalTemplate content={content} colorScheme={colorScheme} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors print:bg-white print:py-0">
      {/* Floating Action Buttons - Hidden when printing */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 print:hidden">
        <button
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="group relative bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          aria-label={downloading ? "Generating PDF..." : "Download PDF"}
        >
          {downloading ? (
            <svg
              className="w-5 h-5 animate-spin"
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
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          )}
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {downloading ? "Generating PDF..." : "Download PDF"}
          </span>
        </button>
      </div>

      {/* Resume Content */}
      <div className="px-4 print:px-0">{renderTemplate()}</div>
    </div>
  );
}

