'use client';

import { useEncryption } from './encryption-context';
import { encryptResume, decryptResume, importKeyFromBase64 } from './encryption';
import { ResumeContent, ResumeListItem, Resume } from '../types';
import { storeResumeKeySecurely, getResumeKeySecurely } from './secure-key-storage';
import { handleRateLimitError } from '../utils/rate-limit-error';
import { decryptInWorker, isDecryptionWorkerSupported } from './decryption-worker-manager';

// Batch size for decryption to prevent blocking the main thread
const DECRYPTION_BATCH_SIZE = 10;

/**
 * Helper function to split an array into chunks
 */
function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * Helper function to yield to the main thread between batches
 * This allows the browser to paint frames and keep the UI responsive
 */
function yieldToMainThread(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 0));
}

export function useEncryptedResumes() {
  const { encryptionKey, hasKey, userPassword, userId } = useEncryption();

  /**
   * Fetch all resumes and decrypt their titles in batches for better performance
   * Uses Web Worker for decryption to keep the main thread responsive
   * Processes resumes in chunks to prevent blocking the main thread
   */
  const fetchEncryptedResumes = async (includeArchived = false): Promise<ResumeListItem[]> => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    const response = await fetch(`/api/resumes?includeArchived=${includeArchived}`);
    if (!response.ok) {
      throw new Error('Failed to fetch resumes');
    }

    const encryptedResumes: ResumeListItem[] = await response.json();

    // Check if we can use the Web Worker for decryption
    const useWorker = isDecryptionWorkerSupported();

    // Process resumes in batches to prevent blocking the main thread
    const batches = chunkArray(encryptedResumes, DECRYPTION_BATCH_SIZE);
    const decryptedResumes: ResumeListItem[] = [];

    for (const batch of batches) {
      // Decrypt all resumes in the current batch in parallel
      const batchResults = await Promise.all(
        batch.map(async (resume) => {
          try {
            let keyToUse = encryptionKey;

            // Shareable resumes use per-resume keys stored in IndexedDB (encrypted)
            if (resume.is_shareable && userPassword && userId) {
              const resumeKey = await getResumeKeySecurely(resume.id, userPassword, userId);
              if (resumeKey) {
                keyToUse = resumeKey;
              } else {
                // If we don't have the key stored, we can't decrypt
                return {
                  ...resume,
                  title: '[Key Not Found]',
                  content: resume.content, // Keep encrypted content (TemplatePreview will handle fallback)
                } as ResumeListItem;
              }
            }

            // Decrypt both title and content using Web Worker if available
            let title: string;
            let content: ResumeContent;
            const encryptedTitle = { ciphertext: resume.title, iv: resume.title_iv || '' };
            const encryptedContent = { ciphertext: resume.content, iv: resume.content_iv || '' };

            if (useWorker) {
              try {
                // Use Web Worker for decryption (offloads from main thread)
                // Decrypt both title and content in parallel
                const [decryptedTitle, decryptedContentStr] = await Promise.all([
                  decryptInWorker(encryptedTitle, keyToUse),
                  decryptInWorker(encryptedContent, keyToUse),
                ]);
                title = decryptedTitle;
                content = JSON.parse(decryptedContentStr) as ResumeContent;
              } catch (workerError) {
                // Fallback to main thread if worker fails
                console.warn('Worker decryption failed, falling back to main thread:', workerError);
                const decrypted = await decryptResume(encryptedTitle, encryptedContent, keyToUse);
                title = decrypted.title;
                content = decrypted.content;
              }
            } else {
              // Use main thread decryption
              const decrypted = await decryptResume(encryptedTitle, encryptedContent, keyToUse);
              title = decrypted.title;
              content = decrypted.content;
            }

            return {
              ...resume,
              title,
              content: content as unknown as string, // Type cast needed for ResumeListItem
              is_encrypted: true,
            } as ResumeListItem;
          } catch {
            // SECURITY: Don't log error details - user will see UI error message
            return {
              ...resume,
              title: '[Decryption Failed]',
              content: resume.content, // Keep encrypted content (TemplatePreview will handle fallback)
              is_encrypted: true,
            } as ResumeListItem;
          }
        })
      );

      decryptedResumes.push(...batchResults);

      // Yield to the main thread between batches to keep UI responsive
      // Skip yielding on the last batch to avoid unnecessary delay
      if (batches.indexOf(batch) < batches.length - 1) {
        await yieldToMainThread();
      }
    }

    return decryptedResumes;
  };

  /**
   * Create an encrypted resume
   * @param shareable - If true, generates a per-resume key for public sharing
   * @param theme - The theme to use for the resume
   */
  const createEncryptedResume = async (
    title: string,
    content: ResumeContent,
    theme?: string,
    shareable: boolean = false,
    colorScheme?: string,
    animationEnabled: boolean = true
  ) => {
    // For shareable resumes, we generate a new key per resume
    // For non-shareable resumes, we use the master key from IndexedDB
    const useKey = shareable ? undefined : (encryptionKey || undefined);

    if (!shareable && !encryptionKey) {
      throw new Error('Encryption key not available');
    }

    const { encryptedTitle, encryptedContent, key } = await encryptResume(
      title,
      content,
      useKey,
      shareable
    );

    const response = await fetch('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        encryptedTitle,
        encryptedContent,
        theme,
        colorScheme,
        animationEnabled,
        isShareable: shareable,
      }),
    });

    if (!response.ok) {
      const rateLimitError = await handleRateLimitError(response);
      if (rateLimitError) {
        throw new Error(rateLimitError);
      }
      throw new Error('Failed to create resume');
    }

    const resume = await response.json();

    // For shareable resumes, store the key in IndexedDB (encrypted with user password)
    if (shareable && key && userPassword && userId) {
      try {
        const cryptoKey = await importKeyFromBase64(key);
        await storeResumeKeySecurely(resume.id, cryptoKey, userPassword, userId);
      } catch {
        // SECURITY: Don't log error details - key storage failure is non-critical
        // Resume is still created successfully, key just won't be cached locally
      }
    }

    // Return the resume with the encryption key (for shareable resumes)
    return { ...resume, encryptionKey: key };
  };

  /**
   * Fetch and decrypt a single resume
   */
  const fetchEncryptedResume = async (id: string): Promise<Omit<Resume, 'content'> & { content: ResumeContent }> => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    const response = await fetch(`/api/resumes/${id}`);
    if (!response.ok) {
      const rateLimitError = await handleRateLimitError(response);
      if (rateLimitError) {
        throw new Error(rateLimitError);
      }
      throw new Error('Failed to fetch resume');
    }

    const encryptedResume: Resume = await response.json();

    // Determine which key to use
    let keyToUse = encryptionKey;
    if (encryptedResume.is_shareable && userPassword && userId) {
      const resumeKey = await getResumeKeySecurely(id, userPassword, userId);
      if (resumeKey) {
        keyToUse = resumeKey;
      } else {
        throw new Error('Resume key not found for shareable resume');
      }
    }

    const { title, content } = await decryptResume(
      { ciphertext: encryptedResume.title, iv: encryptedResume.title_iv || '' },
      { ciphertext: encryptedResume.content as string, iv: encryptedResume.content_iv || '' },
      keyToUse
    );

    return {
      ...encryptedResume,
      title,
      content,
    };
  };

  /**
   * Update an encrypted resume
   */
  const updateEncryptedResume = async (
    id: string,
    title: string,
    content: ResumeContent,
    otherUpdates?: { isArchived?: boolean; isPublic?: boolean; theme?: string; colorScheme?: string; animationEnabled?: boolean }
  ) => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    // First, fetch the resume to check if it's shareable
    const fetchResponse = await fetch(`/api/resumes/${id}`);
    if (!fetchResponse.ok) {
      throw new Error('Failed to fetch resume metadata');
    }
    const resumeMetadata: Resume = await fetchResponse.json();

    // Determine which key to use for encryption
    let keyToUse = encryptionKey;
    if (resumeMetadata.is_shareable && userPassword && userId) {
      const resumeKey = await getResumeKeySecurely(id, userPassword, userId);
      if (resumeKey) {
        keyToUse = resumeKey;
      } else {
        throw new Error('Resume key not found for shareable resume');
      }
    }

    const { encryptedTitle, encryptedContent } = await encryptResume(
      title,
      content,
      keyToUse
    );

    const response = await fetch(`/api/resumes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        encryptedTitle,
        encryptedContent,
        ...otherUpdates,
      }),
    });

    if (!response.ok) {
      const rateLimitError = await handleRateLimitError(response);
      if (rateLimitError) {
        throw new Error(rateLimitError);
      }
      throw new Error('Failed to update resume');
    }

    return response.json();
  };

  /**
   * Toggle shareable flag for a resume
   * This will re-encrypt the resume with the appropriate key
   * @param id - Resume ID
   * @param makeShareable - Whether to make the resume shareable
   * @param existingResumeData - Optional already-decrypted resume data to avoid fetching
   * @param shareLinkOptions - Optional parameters for creating a share link when enabling sharing
   */
  const toggleShareable = async (
    id: string,
    makeShareable: boolean,
    existingResumeData?: { title: string; content: ResumeContent },
    shareLinkOptions?: { createShareLink?: boolean; shareLinkLabel?: string }
  ) => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    // Use existing data if provided, otherwise fetch and decrypt
    let title: string;
    let content: ResumeContent;

    if (existingResumeData) {
      // Use the already-decrypted data - no GET request needed!
      title = existingResumeData.title;
      content = existingResumeData.content;
    } else {
      // Fallback: fetch and decrypt the resume with its current key
      const resume = await fetchEncryptedResume(id);
      title = resume.title;
      content = resume.content as ResumeContent;
    }

    // Re-encrypt with the appropriate key
    const useKey = makeShareable ? undefined : (encryptionKey || undefined);
    const { encryptedTitle, encryptedContent, key } = await encryptResume(
      title,
      content,
      useKey,
      makeShareable
    );

    // Update the resume with new encrypted data and shareable flag
    // Optionally create a share link in the same request
    const response = await fetch(`/api/resumes/${id}/toggle-shareable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        isShareable: makeShareable,
        encryptedTitle,
        encryptedContent,
        createShareLink: shareLinkOptions?.createShareLink,
        shareLinkLabel: shareLinkOptions?.shareLinkLabel,
      }),
    });

    if (!response.ok) {
      const rateLimitError = await handleRateLimitError(response);
      if (rateLimitError) {
        throw new Error(rateLimitError);
      }
      throw new Error('Failed to toggle shareable');
    }

    const result = await response.json();

    // If making shareable, store the new key
    if (makeShareable && key && userPassword && userId) {
      try {
        const cryptoKey = await importKeyFromBase64(key);
        await storeResumeKeySecurely(id, cryptoKey, userPassword, userId);
      } catch {
        // SECURITY: Don't log error details - key storage failure is non-critical
      }
    }

    // Return both the resume and share link (if created)
    return {
      ...result.resume,
      encryptionKey: key,
      shareLink: result.shareLink
    };
  };

  return {
    hasKey,
    encryptionKey,
    fetchEncryptedResumes,
    createEncryptedResume,
    fetchEncryptedResume,
    updateEncryptedResume,
    toggleShareable,
  };
}

