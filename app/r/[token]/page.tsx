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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">
          {keyLoading ? 'Loading encryption key...' : 'Loading resume...'}
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {errorMessage ? '⚠️ Error' : 'Resume Not Found'}
          </h1>
          <p className="text-gray-600">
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
      case 'professional':
      default:
        return <ProfessionalTemplate content={content} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {/* Controls - Hidden when printing */}
      <div className="max-w-4xl mx-auto mb-6 px-4 print:hidden">
        <div className="bg-white rounded-lg shadow-sm p-4 flex justify-end gap-3">
          <button
            onClick={handlePrint}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            🖨️ Print
          </button>
          <button
            onClick={handleDownloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            📥 Download PDF
          </button>
        </div>
      </div>

      {/* Resume Content */}
      <div className="px-4">{renderTemplate()}</div>
    </div>
  );
}

