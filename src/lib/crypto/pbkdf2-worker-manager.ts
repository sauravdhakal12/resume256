/**
 * Manager for PBKDF2 Web Worker
 * Handles communication with the worker and provides a Promise-based API
 */

let worker: Worker | null = null;
let messageId = 0;
const pendingMessages = new Map<number, {
  resolve: (value: ArrayBuffer) => void;
  reject: (error: Error) => void;
}>();

/**
 * Initialize the PBKDF2 worker
 */
function initWorker(): Worker {
  if (worker) {
    return worker;
  }

  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof Worker === 'undefined') {
    throw new Error('Web Workers are not supported in this environment');
  }

  worker = new Worker('/workers/pbkdf2-worker.js');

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
      pending.reject(new Error(error || 'Worker operation failed'));
    }
  };

  worker.onerror = (error) => {
    console.error('Worker error:', error);
    // Reject all pending messages
    for (const [id, pending] of pendingMessages.entries()) {
      pending.reject(new Error('Worker encountered an error'));
      pendingMessages.delete(id);
    }
  };

  return worker;
}

/**
 * Derive KEK using the Web Worker
 * Returns raw key material as ArrayBuffer
 */
export async function deriveKEKInWorker(
  password: string,
  salt: Uint8Array
): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    try {
      const w = initWorker();
      const id = messageId++;

      pendingMessages.set(id, { resolve, reject });

      w.postMessage({
        type: 'deriveKEK',
        id,
        data: {
          password,
          salt,
        },
      });

      // Timeout after 10 seconds
      setTimeout(() => {
        if (pendingMessages.has(id)) {
          pendingMessages.delete(id);
          reject(new Error('Worker operation timed out'));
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
export function terminateWorker(): void {
  if (worker) {
    worker.terminate();
    worker = null;
    pendingMessages.clear();
  }
}

/**
 * Check if Web Workers are supported
 */
export function isWorkerSupported(): boolean {
  return typeof window !== 'undefined' && typeof Worker !== 'undefined';
}

/**
 * Pre-warm the worker by initializing it early
 * This ensures the worker is ready when needed for actual operations
 */
export function prewarmWorker(): void {
  if (isWorkerSupported()) {
    try {
      initWorker();
    } catch (error) {
      // Silently fail - worker will be initialized on first use if this fails
      console.debug('Worker prewarm failed:', error);
    }
  }
}

