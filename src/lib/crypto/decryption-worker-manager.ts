/**
 * Manager for Decryption Web Worker
 * Handles communication with the worker and provides a Promise-based API
 */

import { EncryptedData } from './encryption';

let worker: Worker | null = null;
let messageId = 0;
const pendingMessages = new Map<number, {
  resolve: (value: string) => void;
  reject: (error: Error) => void;
}>();

/**
 * Initialize the decryption worker
 */
function initWorker(): Worker {
  if (worker) {
    return worker;
  }

  // Check if we're in a browser environment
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

/**
 * Decrypt data using the Web Worker
 * @param encryptedData - Encrypted data with ciphertext and IV
 * @param key - CryptoKey to use for decryption
 * @returns Promise<string> - Decrypted text
 */
export async function decryptInWorker(
  encryptedData: EncryptedData,
  key: CryptoKey
): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      // Export the key to raw bytes so we can transfer it to the worker
      const rawKeyBytes = await crypto.subtle.exportKey('raw', key);

      const w = initWorker();
      const id = messageId++;

      pendingMessages.set(id, { resolve, reject });

      // Transfer the key bytes to the worker
      w.postMessage({
        type: 'decrypt',
        id,
        data: {
          rawKeyBytes,
          ciphertext: encryptedData.ciphertext,
          iv: encryptedData.iv,
        },
      }, [rawKeyBytes]); // Transfer ownership of the ArrayBuffer

      // Timeout after 10 seconds
      setTimeout(() => {
        if (pendingMessages.has(id)) {
          pendingMessages.delete(id);
          reject(new Error('Worker decryption timed out'));
        }
      }, 10000);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Terminate the worker (cleanup)
 */
export function terminateDecryptionWorker(): void {
  if (worker) {
    worker.terminate();
    worker = null;
    pendingMessages.clear();
  }
}

/**
 * Check if Web Workers are supported
 */
export function isDecryptionWorkerSupported(): boolean {
  return typeof window !== 'undefined' && typeof Worker !== 'undefined';
}

/**
 * Pre-warm the worker by initializing it early
 * This ensures the worker is ready when needed for actual operations
 */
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

