'use client';

import { useState, useEffect } from 'react';
import { useEncryption } from './encryption-context';
import { encryptResume, decryptResume, decryptResumeTitle, EncryptedData, importKeyFromBase64 } from './encryption';
import { ResumeContent, ResumeListItem, Resume } from '../types';
import { storeResumeKeySecurely, getResumeKeySecurely } from './secure-key-storage';

export function useEncryptedResumes() {
  const { encryptionKey, hasKey, userPassword, userId } = useEncryption();

  /**
   * Fetch all resumes and decrypt their titles and content for display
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

    // Decrypt titles and content for display
    const decryptedResumes = await Promise.all(
      encryptedResumes.map(async (resume) => {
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
                content: '[Key Not Found]',
              } as ResumeListItem;
            }
          }

          // Decrypt both title and content
          const { title, content } = await decryptResume(
            { ciphertext: resume.title, iv: resume.title_iv || '' },
            { ciphertext: resume.content, iv: resume.content_iv || '' },
            keyToUse
          );

          return {
            ...resume,
            title,
            content,
            is_encrypted: true,
          } as ResumeListItem;
        } catch (error) {
          // SECURITY: Don't log error details - user will see UI error message
          return {
            ...resume,
            title: '[Decryption Failed]',
            content: '[Decryption Failed]',
            is_encrypted: true,
          } as ResumeListItem;
        }
      })
    );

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
    colorScheme?: string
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
        isShareable: shareable,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        throw new Error(`Too many requests. Please wait ${waitTime} before trying again.`);
      }
      throw new Error('Failed to create resume');
    }

    const resume = await response.json();

    // For shareable resumes, store the key in IndexedDB (encrypted with user password)
    if (shareable && key && userPassword && userId) {
      try {
        const cryptoKey = await importKeyFromBase64(key);
        await storeResumeKeySecurely(resume.id, cryptoKey, userPassword, userId);
      } catch (error) {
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
  const fetchEncryptedResume = async (id: string) => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    const response = await fetch(`/api/resumes/${id}`);
    if (!response.ok) {
      if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        throw new Error(`Too many requests. Please wait ${waitTime} before trying again.`);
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
    otherUpdates?: { isArchived?: boolean; isPublic?: boolean; theme?: string; colorScheme?: string }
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
      if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        throw new Error(`Too many requests. Please wait ${waitTime} before trying again.`);
      }
      throw new Error('Failed to update resume');
    }

    return response.json();
  };

  /**
   * Toggle shareable flag for a resume
   * This will re-encrypt the resume with the appropriate key
   */
  const toggleShareable = async (
    id: string,
    makeShareable: boolean
  ) => {
    if (!encryptionKey) {
      throw new Error('Encryption key not available');
    }

    // First, fetch and decrypt the resume with its current key
    const resume = await fetchEncryptedResume(id);

    // Re-encrypt with the appropriate key
    const useKey = makeShareable ? undefined : (encryptionKey || undefined);
    const { encryptedTitle, encryptedContent, key } = await encryptResume(
      resume.title,
      resume.content as ResumeContent,
      useKey,
      makeShareable
    );

    // Update the resume with new encrypted data and shareable flag
    const response = await fetch(`/api/resumes/${id}/toggle-shareable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        isShareable: makeShareable,
        encryptedTitle,
        encryptedContent,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 0;
        const waitTime = retryAfter < 60
          ? `${retryAfter} seconds`
          : `${Math.ceil(retryAfter / 60)} minutes`;
        throw new Error(`Too many requests. Please wait ${waitTime} before trying again.`);
      }
      throw new Error('Failed to toggle shareable');
    }

    const updatedResume = await response.json();

    // If making shareable, store the new key
    if (makeShareable && key && userPassword && userId) {
      try {
        const cryptoKey = await importKeyFromBase64(key);
        await storeResumeKeySecurely(id, cryptoKey, userPassword, userId);
      } catch (error) {
        // SECURITY: Don't log error details - key storage failure is non-critical
      }
    }

    return { ...updatedResume, encryptionKey: key };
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

