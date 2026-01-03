/**
 * IndexedDB storage for wrapped encryption keys.
 * 
 * Handles storing and retrieving wrapped keys from IndexedDB.
 * Keys are stored encrypted (wrapped) - this module only handles storage,
 * not the wrapping/unwrapping logic.
 */

import { WrappedKeyData } from './types';
import { wrapKey, unwrapKey } from './key-derivation';

const DB_NAME = 'ResumeEncryptionDB';
const DB_VERSION = 2;
const STORE_NAME = 'encrypted-keys';
const MASTER_KEY_PREFIX = 'master-key-wrapped-';
const RESUME_KEY_PREFIX = 'resume-key-wrapped-';

function openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
    });
}

async function storeWrappedKey(
    keyId: string,
    wrappedData: WrappedKeyData
): Promise<void> {
    try {
        const db = await openDatabase();
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);

        return new Promise((resolve, reject) => {
            const req1 = store.put(wrappedData.wrappedKey, keyId);
            const req2 = store.put(wrappedData.salt, `${keyId}-salt`);
            const req3 = store.put(wrappedData.iv, `${keyId}-iv`);

            req1.onerror = () => reject(req1.error);
            req2.onerror = () => reject(req2.error);
            req3.onerror = () => reject(req3.error);

            transaction.oncomplete = () => {
                db.close();
                resolve();
            };

            transaction.onerror = () => {
                db.close();
                reject(transaction.error);
            };
        });
    } catch (error) {
        throw new Error(`Failed to store wrapped key: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

async function getWrappedKey(keyId: string): Promise<WrappedKeyData | null> {
    try {
        const db = await openDatabase();
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);

        return new Promise((resolve, reject) => {
            const req1 = store.get(keyId);
            const req2 = store.get(`${keyId}-salt`);
            const req3 = store.get(`${keyId}-iv`);

            let wrappedKey: ArrayBuffer | null = null;
            let salt: ArrayBuffer | null = null;
            let iv: ArrayBuffer | null = null;
            let completed = 0;

            const checkComplete = () => {
                completed++;
                if (completed === 3) {
                    if (wrappedKey && salt && iv) {
                        resolve({ wrappedKey, salt, iv });
                    } else {
                        resolve(null);
                    }
                }
            };

            req1.onsuccess = () => {
                wrappedKey = req1.result;
                checkComplete();
            };
            req2.onsuccess = () => {
                salt = req2.result;
                checkComplete();
            };
            req3.onsuccess = () => {
                iv = req3.result;
                checkComplete();
            };

            req1.onerror = () => reject(req1.error);
            req2.onerror = () => reject(req2.error);
            req3.onerror = () => reject(req3.error);

            transaction.oncomplete = () => db.close();
        });
    } catch {
        return null;
    }
}

async function deleteWrappedKey(keyId: string): Promise<void> {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
        const req1 = store.delete(keyId);
        const req2 = store.delete(`${keyId}-salt`);
        const req3 = store.delete(`${keyId}-iv`);

        req1.onerror = () => reject(req1.error);
        req2.onerror = () => reject(req2.error);
        req3.onerror = () => reject(req3.error);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

// ============================================================================
// Master Key Operations
// ============================================================================

export async function storeMasterKeySecurely(
    key: CryptoKey,
    password: string,
    userId: string
): Promise<void> {
    const wrappedData = await wrapKey(key, password);
    const keyId = `${MASTER_KEY_PREFIX}${userId}`;
    await storeWrappedKey(keyId, wrappedData);
}

export async function getMasterKeySecurely(
    password: string,
    userId: string
): Promise<CryptoKey | null> {
    const keyId = `${MASTER_KEY_PREFIX}${userId}`;
    const wrappedData = await getWrappedKey(keyId);
    if (!wrappedData) {
        return null;
    }

    try {
        return await unwrapKey(wrappedData, password);
    } catch {
        return null;
    }
}

export async function hasMasterKeySecurely(userId: string): Promise<boolean> {
    const keyId = `${MASTER_KEY_PREFIX}${userId}`;
    const wrappedData = await getWrappedKey(keyId);
    return wrappedData !== null;
}

export async function deleteMasterKeySecurely(userId: string): Promise<void> {
    try {
        const keyId = `${MASTER_KEY_PREFIX}${userId}`;
        await deleteWrappedKey(keyId);
    } catch (error) {
        throw new Error(`Failed to delete master key: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

// ============================================================================
// Resume Key Operations
// ============================================================================

export async function storeResumeKeySecurely(
    resumeId: string,
    key: CryptoKey,
    password: string,
    userId: string
): Promise<void> {
    const wrappedData = await wrapKey(key, password);
    const keyId = `${RESUME_KEY_PREFIX}${userId}-${resumeId}`;
    await storeWrappedKey(keyId, wrappedData);
}

export async function getResumeKeySecurely(
    resumeId: string,
    password: string,
    userId: string
): Promise<CryptoKey | null> {
    const keyId = `${RESUME_KEY_PREFIX}${userId}-${resumeId}`;
    const wrappedData = await getWrappedKey(keyId);
    if (!wrappedData) {
        return null;
    }

    try {
        return await unwrapKey(wrappedData, password);
    } catch {
        return null;
    }
}

export async function deleteResumeKeySecurely(resumeId: string, userId: string): Promise<void> {
    try {
        const keyId = `${RESUME_KEY_PREFIX}${userId}-${resumeId}`;
        await deleteWrappedKey(keyId);
    } catch (error) {
        throw new Error(`Failed to delete resume key: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

export async function getAllResumeKeyIds(userId: string): Promise<string[]> {
    try {
        const db = await openDatabase();
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);

        return new Promise((resolve, reject) => {
            const request = store.getAllKeys();

            request.onsuccess = () => {
                const allKeys = request.result as string[];
                const userPrefix = `${RESUME_KEY_PREFIX}${userId}-`;

                const resumeKeyIds = allKeys
                    .filter(key =>
                        key.startsWith(userPrefix) &&
                        !key.endsWith('-salt') &&
                        !key.endsWith('-iv')
                    )
                    .map(key => key.replace(userPrefix, ''));

                db.close();
                resolve(resumeKeyIds);
            };

            request.onerror = () => {
                db.close();
                reject(request.error);
            };
        });
    } catch (error) {
        throw new Error(`Failed to get resume key IDs: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

// ============================================================================
// Bulk Operations
// ============================================================================

export async function deleteAllKeysSecurely(userId: string): Promise<void> {
    try {
        const resumeKeyIds = await getAllResumeKeyIds(userId);

        for (const resumeId of resumeKeyIds) {
            await deleteResumeKeySecurely(resumeId, userId);
        }

        await deleteMasterKeySecurely(userId);
    } catch (error) {
        throw new Error(`Failed to delete all keys: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

export async function exportAllKeys(password: string, userId: string): Promise<Record<string, string>> {
    const exportData: Record<string, string> = {};

    try {
        const masterKey = await getMasterKeySecurely(password, userId);
        if (masterKey) {
            const { exportKeyToBase64 } = await import('./encryption');
            const masterKeyBase64 = await exportKeyToBase64(masterKey);
            exportData['master-encryption-key'] = masterKeyBase64;
        }

        const resumeIds = await getAllResumeKeyIds(userId);
        for (const resumeId of resumeIds) {
            const resumeKey = await getResumeKeySecurely(resumeId, password, userId);
            if (resumeKey) {
                const { exportKeyToBase64 } = await import('./encryption');
                const resumeKeyBase64 = await exportKeyToBase64(resumeKey);
                exportData[`resume-key-${resumeId}`] = resumeKeyBase64;
            }
        }

        return exportData;
    } catch (error) {
        throw new Error(`Failed to export all keys: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
