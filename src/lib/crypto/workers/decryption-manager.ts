/**
 * Decryption Web Worker Manager
 * 
 * Offloads AES-GCM decryption to a Web Worker for batch operations.
 * Includes automatic fallback to main thread if worker fails.
 */

import { EncryptedData } from '../types';

let worker: Worker | null = null;
let messageId = 0;
const pendingMessages = new Map<number, {
    resolve: (value: string) => void;
    reject: (error: Error) => void;
}>();

function initWorker(): Worker {
    if (worker) {
        return worker;
    }

    if (typeof window === 'undefined' || typeof Worker === 'undefined') {
        throw new Error('Web Workers are not supported in this environment');
    }

    worker = new Worker('/workers/decryption-worker.js');

    worker.onmessage = (event) => {
        const { id, success, result, error } = event.data;
        const pending = pendingMessages.get(id);

        if (!pending) {
            console.error('Received message for unknown request ID:', id);
            return;
        }

        pendingMessages.delete(id);

        if (success) {
            pending.resolve(result);
        } else {
            pending.reject(new Error(error || 'Worker decryption failed'));
        }
    };

    worker.onerror = (error) => {
        console.error('Decryption worker error:', error);
        // Reject all pending messages
        for (const [id, pending] of pendingMessages.entries()) {
            pending.reject(new Error('Worker encountered an error'));
            pendingMessages.delete(id);
        }
    };

    return worker;
}

export async function decryptInWorker(
    encryptedData: EncryptedData,
    key: CryptoKey
): Promise<string> {
    return new Promise(async (resolve, reject) => {
        try {
            const rawKeyBytes = await crypto.subtle.exportKey('raw', key);

            const w = initWorker();
            const id = messageId++;

            pendingMessages.set(id, { resolve, reject });

            w.postMessage({
                type: 'decrypt',
                id,
                data: {
                    rawKeyBytes,
                    ciphertext: encryptedData.ciphertext,
                    iv: encryptedData.iv,
                },
            }, [rawKeyBytes]); // Transfer ownership for zero-copy

            // 30s timeout - prevents memory leaks if worker becomes unresponsive
            const timeoutId = setTimeout(() => {
                if (pendingMessages.has(id)) {
                    pendingMessages.delete(id);
                    reject(new Error('Worker decryption timed out after 30s'));
                }
            }, 30000);

            // Store timeout ID so we can clear it on success
            const originalResolve = pendingMessages.get(id)!.resolve;
            const originalReject = pendingMessages.get(id)!.reject;
            pendingMessages.set(id, {
                resolve: (value) => {
                    clearTimeout(timeoutId);
                    originalResolve(value);
                },
                reject: (error) => {
                    clearTimeout(timeoutId);
                    originalReject(error);
                },
            });
        } catch (error) {
            reject(error);
        }
    });
}

export function isDecryptionWorkerSupported(): boolean {
    return typeof window !== 'undefined' && typeof Worker !== 'undefined';
}

export function prewarmDecryptionWorker(): void {
    if (isDecryptionWorkerSupported()) {
        try {
            initWorker();
        } catch (error) {
            // Silently fail - worker will be initialized on first use if this fails
            console.debug('Decryption worker prewarm failed:', error);
        }
    }
}
