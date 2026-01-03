'use client';

/**
 * React hook for encrypted resume CRUD operations.
 * 
 * Handles encryption/decryption transparently, with batched decryption
 * and Web Worker offloading to keep UI responsive.
 */

import { useEncryption } from '@/lib/crypto/encryption-context';
import { encryptResume, decryptResume, importKeyFromBase64 } from '@/lib/crypto/encryption';
import { ResumeContent, ResumeListItem, Resume } from '@/lib/types';
import { storeResumeKeySecurely, getResumeKeySecurely } from '@/lib/crypto/key-storage';
import { handleRateLimitError } from '@/lib/utils/rate-limit-error';
import { decryptInWorker, isDecryptionWorkerSupported } from '@/lib/crypto/workers/decryption-manager';

// Process in batches to yield to main thread between chunks
const DECRYPTION_BATCH_SIZE = 10;

function chunkArray<T>(array: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}

function yieldToMainThread(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 0));
}

export function useEncryptedResumes() {
    const { encryptionKey, hasKey, userPassword, userId } = useEncryption();

    const fetchEncryptedResumes = async (includeArchived = false): Promise<ResumeListItem[]> => {
        if (!encryptionKey) {
            throw new Error('Encryption key not available');
        }

        const response = await fetch(`/api/resumes?includeArchived=${includeArchived}`);
        if (!response.ok) {
            throw new Error('Failed to fetch resumes');
        }

        const encryptedResumes: ResumeListItem[] = await response.json();

        const useWorker = isDecryptionWorkerSupported();
        const batches = chunkArray(encryptedResumes, DECRYPTION_BATCH_SIZE);
        const decryptedResumes: ResumeListItem[] = [];

        for (const batch of batches) {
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

                        let title: string;
                        let content: ResumeContent;
                        const encryptedTitle = { ciphertext: resume.title, iv: resume.title_iv || '' };
                        const encryptedContent = { ciphertext: resume.content, iv: resume.content_iv || '' };

                        if (useWorker) {
                            try {
                                const [decryptedTitle, decryptedContentStr] = await Promise.all([
                                    decryptInWorker(encryptedTitle, keyToUse),
                                    decryptInWorker(encryptedContent, keyToUse),
                                ]);
                                title = decryptedTitle;
                                try {
                                    content = JSON.parse(decryptedContentStr) as ResumeContent;
                                } catch (parseError) {
                                    console.error('Failed to parse decrypted content as JSON:', parseError);
                                    throw new Error('Decrypted content is not valid JSON');
                                }
                            } catch (workerError) {
                                console.warn('Worker decryption failed, falling back to main thread:', workerError);
                                const decrypted = await decryptResume(encryptedTitle, encryptedContent, keyToUse);
                                title = decrypted.title;
                                content = decrypted.content;
                            }
                        } else {
                            const decrypted = await decryptResume(encryptedTitle, encryptedContent, keyToUse);
                            title = decrypted.title;
                            content = decrypted.content;
                        }

                        return {
                            ...resume,
                            title,
                            content: content as unknown as string,
                            is_encrypted: true,
                        } as ResumeListItem;
                    } catch {
                        // Decryption failed - return placeholder title, keep encrypted content for potential recovery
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

            if (batches.indexOf(batch) < batches.length - 1) {
                await yieldToMainThread();
            }
        }

        return decryptedResumes;
    };

    const createEncryptedResume = async (
        title: string,
        content: ResumeContent,
        theme?: string,
        shareable: boolean = false,
        colorScheme?: string,
        animationEnabled: boolean = true
    ) => {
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

        if (shareable && key && userPassword && userId) {
            try {
                const cryptoKey = await importKeyFromBase64(key);
                await storeResumeKeySecurely(resume.id, cryptoKey, userPassword, userId);
            } catch {
                // Non-critical: Resume created successfully, but key won't be cached locally
                // User can still share resume via URL fragment containing the key
            }
        }

        return { ...resume, encryptionKey: key };
    };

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

    const updateEncryptedResume = async (
        id: string,
        title: string,
        content: ResumeContent,
        otherUpdates?: { isArchived?: boolean; isPublic?: boolean; theme?: string; colorScheme?: string; animationEnabled?: boolean }
    ) => {
        if (!encryptionKey) {
            throw new Error('Encryption key not available');
        }

        const fetchResponse = await fetch(`/api/resumes/${id}`);
        if (!fetchResponse.ok) {
            throw new Error('Failed to fetch resume metadata');
        }
        const resumeMetadata: Resume = await fetchResponse.json();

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

    const toggleShareable = async (
        id: string,
        makeShareable: boolean,
        existingResumeData?: { title: string; content: ResumeContent },
        shareLinkOptions?: { createShareLink?: boolean; shareLinkLabel?: string }
    ) => {
        if (!encryptionKey) {
            throw new Error('Encryption key not available');
        }

        let title: string;
        let content: ResumeContent;

        if (existingResumeData) {
            title = existingResumeData.title;
            content = existingResumeData.content;
        } else {
            const resume = await fetchEncryptedResume(id);
            title = resume.title;
            content = resume.content as ResumeContent;
        }

        const useKey = makeShareable ? undefined : (encryptionKey || undefined);
        const { encryptedTitle, encryptedContent, key } = await encryptResume(
            title,
            content,
            useKey,
            makeShareable
        );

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

        if (makeShareable && key && userPassword && userId) {
            try {
                const cryptoKey = await importKeyFromBase64(key);
                await storeResumeKeySecurely(id, cryptoKey, userPassword, userId);
            } catch {

            }
        }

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
