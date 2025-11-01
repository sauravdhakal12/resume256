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
import AnimeTemplate from '@/components/resume-templates/AnimeTemplate';
import RetroTemplate from '@/components/resume-templates/RetroTemplate';
import NeonTemplate from '@/components/resume-templates/NeonTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import StartupTemplate from '@/components/resume-templates/StartupTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';
import { useEncryption } from '@/lib/crypto/encryption-context';
import { decryptResume, importKeyFromBase64 } from '@/lib/crypto/encryption';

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
          is_encrypted: data.is_encrypted,
          has_title: !!data.title,
          has_content: !!data.content
        });

        // If resume is encrypted, decrypt it
        if (data.is_encrypted) {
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
          setResume(data);
        }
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

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch(`/api/public/resume/${params.token}/pdf`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resume?.title || 'resume'}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (err) {
      console.error('Error downloading PDF:', err);
      alert('Failed to download PDF');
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
    const content = resume.content as ResumeContent;
    switch (theme) {
      case 'modern':
        return <ModernTemplate content={content} />;
      case 'minimal':
        return <MinimalTemplate content={content} />;
      case 'creative':
        return <CreativeTemplate content={content} />;
      case 'executive':
        return <ExecutiveTemplate content={content} />;
      case 'technical':
        return <TechnicalTemplate content={content} />;
      case 'compact':
        return <CompactTemplate content={content} />;
      case 'cyberpunk':
        return <CyberpunkTemplate content={content} />;
      case 'anime':
        return <AnimeTemplate content={content} />;
      case 'retro':
        return <RetroTemplate content={content} />;
      case 'neon':
        return <NeonTemplate content={content} />;
      case 'corporate':
        return <CorporateTemplate content={content} />;
      case 'consulting':
        return <ConsultingTemplate content={content} />;
      case 'academic':
        return <AcademicTemplate content={content} />;
      case 'startup':
        return <StartupTemplate content={content} />;
      case 'classicats':
        return <ClassicATSTemplate content={content} />;
      case 'sidebarpro':
        return <SidebarProTemplate content={content} />;
      case 'amazonlp':
        return <LeadershipFocusedTemplate content={content} />;
      case 'googleswe':
        return <FAANGSWETemplate content={content} />;
      case 'atsoptimized':
        return <ATSOptimizedTemplate content={content} />;
      case 'hybridats':
        return <HybridATSTemplate content={content} />;
      case 'metrics':
        return <MetricsTemplate content={content} />;
      case 'simpleats':
        return <SimpleATSTemplate content={content} />;
      case 'professional':
      default:
        return <ProfessionalTemplate content={content} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors print:bg-white print:py-0">
      {/* Floating Action Buttons - Hidden when printing */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 print:hidden">
        <button
          onClick={handlePrint}
          className="group relative bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 dark:border-gray-700"
          aria-label="Print resume"
        >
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
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Print Resume
          </span>
        </button>

        <button
          onClick={handleDownloadPDF}
          className="group relative bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
          aria-label="Download PDF"
        >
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
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Download PDF
          </span>
        </button>
      </div>

      {/* Resume Content */}
      <div className="px-4 print:px-0">{renderTemplate()}</div>
    </div>
  );
}

