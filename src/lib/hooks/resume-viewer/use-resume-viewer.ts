import { useState, useEffect, useCallback } from 'react';
import { Resume, ResumeContent } from '@/lib/types';
import { decryptResume } from '@/lib/crypto/encryption';

interface UseResumeViewerOptions {
  token: string;
  isPreview: boolean;
  urlKeyReady: boolean;
  keyLoading: boolean;
  getEncryptionKey: (isShareable: boolean) => Promise<{
    key: CryptoKey | null;
    error: string | null;
  }>;
}

interface UseResumeViewerReturn {
  resume: Resume | null;
  loading: boolean;
  error: boolean;
  errorMessage: string;
  viewTracked: boolean;
}

/**
 * Hook for fetching and decrypting resumes in the public viewer
 * Handles resume loading, decryption, and view tracking
 */
export function useResumeViewer({
  token,
  isPreview,
  urlKeyReady,
  keyLoading,
  getEncryptionKey,
}: UseResumeViewerOptions): UseResumeViewerReturn {
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [viewTracked, setViewTracked] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  const trackView = useCallback(async () => {
    // Only track once per page load
    if (viewTracked) {
      return;
    }

    try {
      const url = `/api/public/resume/${token}/view${isPreview ? '?preview=true' : ''}`;
      await fetch(url, { method: 'POST' });
      setViewTracked(true);
    } catch (error) {
      // Silently fail - don't break the page if view tracking fails
      console.error('Failed to track view:', error);
    }
  }, [token, isPreview, viewTracked]);

  const fetchResume = useCallback(async () => {
    // Prevent multiple fetches
    if (hasFetched) {
      console.log('Already fetched, skipping...');
      return;
    }

    setHasFetched(true);

    try {
      const url = `/api/public/resume/${token}${isPreview ? '?preview=true' : ''}`;

      console.log('Fetching resume:', { url, isPreview });

      const response = await fetch(url);
      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Resume data:', {
          has_title_iv: !!data.title_iv,
          has_content_iv: !!data.content_iv,
          has_title: !!data.title,
          has_content: !!data.content,
        });

        // All resumes are encrypted - check for encryption IVs
        if (data.title_iv && data.content_iv) {
          console.log('Resume is encrypted:', {
            is_shareable: data.is_shareable,
            isPreview,
          });

          // Get the appropriate encryption key
          const { key: keyToUse, error: keyError } = await getEncryptionKey(
            data.is_shareable
          );

          if (keyError) {
            setErrorMessage(keyError);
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

        // Handle rate limiting specifically
        if (response.status === 429) {
          const retryAfter = errorData.retryAfter || 0;
          const waitTime = retryAfter < 60
            ? `${retryAfter} seconds`
            : `${Math.ceil(retryAfter / 60)} minutes`;
          setErrorMessage(
            `Too many requests. Please wait ${waitTime} before trying again.`
          );
        } else if (response.status === 404) {
          setErrorMessage('Resume not found or has been removed.');
        } else if (response.status === 401) {
          setErrorMessage('You need to be logged in to view this resume.');
        } else if (response.status === 403) {
          setErrorMessage('This resume is encrypted and cannot be viewed publicly.');
        } else {
          setErrorMessage('Failed to load resume. Please try again later.');
        }
        setError(true);
      }
    } catch (err) {
      console.error('Error fetching resume:', err);
      setErrorMessage('Failed to load resume. Please try again later.');
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [token, isPreview, getEncryptionKey, trackView]);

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
  }, [urlKeyReady, isPreview, keyLoading, fetchResume]);

  return {
    resume,
    loading,
    error,
    errorMessage,
    viewTracked,
  };
}

