/**
 * PBKDF2 Web Worker Manager
 * 
 * Offloads CPU-intensive PBKDF2 key derivation (310k iterations) to a Web Worker
 * to keep the main thread responsive during key operations.
 */

let worker: Worker | null = null;
let messageId = 0;
const pendingMessages = new Map<number, {
    resolve: (value: ArrayBuffer) => void;
    reject: (error: Error) => void;
}>();

function initWorker(): Worker {
    if (worker) {
        return worker;
    }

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

            // 30s timeout - PBKDF2 with 310k iterations can take several seconds on slower devices
            const timeoutId = setTimeout(() => {
                if (pendingMessages.has(id)) {
                    pendingMessages.delete(id);
                    reject(new Error('Worker operation timed out after 30s'));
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

export function isWorkerSupported(): boolean {
    return typeof window !== 'undefined' && typeof Worker !== 'undefined';
}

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
