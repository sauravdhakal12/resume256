import { useState, useEffect } from 'react';
import { importKeyFromBase64, exportKeyToBase64 } from '@/lib/crypto/encryption';

interface UseResumeEncryptionOptions {
  isPreview: boolean;
  masterEncryptionKey: CryptoKey | null;
  keyLoading: boolean;
}

interface UseResumeEncryptionReturn {
  urlKey: string | null;
  urlKeyReady: boolean;
  getEncryptionKey: (isShareable: boolean) => Promise<{
    key: CryptoKey | null;
    error: string | null;
  }>;
  getEncryptionKeyForPdf: () => Promise<string | null>;
}

/**
 * Hook for managing encryption keys in the resume viewer
 * Handles URL fragment key extraction and key selection logic
 */
export function useResumeEncryption({
  isPreview,
  masterEncryptionKey,
  keyLoading,
}: UseResumeEncryptionOptions): UseResumeEncryptionReturn {
  const [urlKey, setUrlKey] = useState<string | null>(null);
  // Extract encryption key from URL fragment on initialization
  const [urlKeyReady, setUrlKeyReady] = useState(false);
  
  useEffect(() => {
    const hash = window.location.hash.substring(1); // Remove the '#'
    console.log('URL hash extracted:', hash ? 'present' : 'not present');
    // Batch state updates together
    if (hash) {
      setUrlKey(hash);
    }
    setUrlKeyReady(true);
  }, []);

  /**
   * Get the appropriate encryption key based on resume type
   */
  const getEncryptionKey = async (
    isShareable: boolean
  ): Promise<{ key: CryptoKey | null; error: string | null }> => {
    // For shareable resumes, use the key from URL fragment
    if (isShareable) {
      if (urlKey) {
        try {
          console.log('Using encryption key from URL fragment');
          const key = await importKeyFromBase64(urlKey);
          return { key, error: null };
        } catch (keyError) {
          console.error('Error importing key from URL:', keyError);
          return {
            key: null,
            error: 'Invalid encryption key in URL. Please check the share link.',
          };
        }
      } else {
        // Shareable resume but no key in URL
        console.error('Shareable resume requires encryption key in URL fragment');
        return {
          key: null,
          error: 'This resume requires an encryption key. Please use the complete share link.',
        };
      }
    }
    // For non-shareable resumes in preview mode, use the master key
    else if (isPreview) {
      if (masterEncryptionKey) {
        console.log('Using master encryption key from IndexedDB');
        return { key: masterEncryptionKey, error: null };
      } else {
        console.error('Preview mode requires master encryption key');
        return {
          key: null,
          error:
            'Master encryption key not found. Please set up your encryption key in the admin panel.',
        };
      }
    }
    // Non-shareable resume without preview mode - should not happen
    else {
      console.error('Non-shareable encrypted resume cannot be viewed publicly');
      return {
        key: null,
        error: 'This resume is private and cannot be viewed publicly.',
      };
    }
  };

  /**
   * Get encryption key for PDF generation
   * Returns base64-encoded key string
   */
  const getEncryptionKeyForPdf = async (): Promise<string | null> => {
    // Use urlKey if available (for shareable resumes with key in URL hash)
    if (urlKey) {
      return urlKey;
    }
    // For preview mode, export the master encryption key
    else if (isPreview && masterEncryptionKey) {
      const keyBase64 = await exportKeyToBase64(masterEncryptionKey);
      return keyBase64;
    }
    return null;
  };

  return {
    urlKey,
    urlKeyReady,
    getEncryptionKey,
    getEncryptionKeyForPdf,
  };
}

