/**
 * Key management service for encryption keys
 * Handles key generation, storage in IndexedDB, import/export
 */

const DB_NAME = 'ResumeEncryptionDB';
const DB_VERSION = 1;
const STORE_NAME = 'keys';
const KEY_ID = 'master-encryption-key';
const RESUME_KEY_PREFIX = 'resume-key-';

export class KeyManagementError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'KeyManagementError';
  }
}

/**
 * Initialize IndexedDB
 */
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

/**
 * Generate a new 256-bit encryption key
 */
export async function generateEncryptionKey(): Promise<CryptoKey> {
  try {
    const key = await crypto.subtle.generateKey(
      {
        name: 'AES-GCM',
        length: 256,
      },
      true, // extractable (needed for export/backup)
      ['encrypt', 'decrypt']
    );

    return key;
  } catch (error) {
    // SECURITY: Do not log key generation errors as they may contain sensitive information
    throw new Error('Failed to generate encryption key');
  }
}

/**
 * Store encryption key in IndexedDB
 */
export async function storeEncryptionKey(key: CryptoKey): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    // Export key to raw format for storage
    const exportedKey = await crypto.subtle.exportKey('raw', key);

    return new Promise((resolve, reject) => {
      const request = store.put(exportedKey, KEY_ID);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);

      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log key storage errors
    throw new Error('Failed to store encryption key');
  }
}

/**
 * Retrieve encryption key from IndexedDB
 */
export async function getEncryptionKey(): Promise<CryptoKey | null> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.get(KEY_ID);

      request.onsuccess = async () => {
        const rawKey = request.result;
        if (!rawKey) {
          resolve(null);
          return;
        }

        try {
          // Import raw key back to CryptoKey
          const key = await crypto.subtle.importKey(
            'raw',
            rawKey,
            {
              name: 'AES-GCM',
              length: 256,
            },
            true,
            ['encrypt', 'decrypt']
          );
          resolve(key);
        } catch (error) {
          reject(error);
        }
      };

      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log key retrieval errors
    return null;
  }
}

/**
 * Check if encryption key exists
 */
export async function hasEncryptionKey(): Promise<boolean> {
  const key = await getEncryptionKey();
  return key !== null;
}

/**
 * Export encryption key as base64 string for backup
 */
export async function exportEncryptionKey(key: CryptoKey): Promise<string> {
  if (!key) {
    throw new KeyManagementError('Key is required for export');
  }

  if (!key.extractable) {
    throw new KeyManagementError('Key is not extractable and cannot be exported');
  }

  try {
    const exportedKey = await crypto.subtle.exportKey('raw', key);
    const keyArray = new Uint8Array(exportedKey);
    let binary = '';
    for (let i = 0; i < keyArray.byteLength; i++) {
      binary += String.fromCharCode(keyArray[i]);
    }
    return btoa(binary);
  } catch (error) {
    // SECURITY: Do not log key export errors as they may contain key material
    throw new KeyManagementError('Failed to export encryption key', error);
  }
}

/**
 * Import encryption key from base64 string
 */
export async function importEncryptionKey(base64Key: string): Promise<CryptoKey> {
  if (!base64Key || typeof base64Key !== 'string') {
    throw new KeyManagementError('Invalid key: must be a non-empty string');
  }

  // Validate base64 format
  const base64Regex = /^[A-Za-z0-9+/]+=*$/;
  if (!base64Regex.test(base64Key.trim())) {
    throw new KeyManagementError('Invalid key format: must be valid base64');
  }

  try {
    // Decode base64 to ArrayBuffer
    const binary = atob(base64Key.trim());

    // Validate key length (256 bits = 32 bytes)
    if (binary.length !== 32) {
      throw new KeyManagementError(`Invalid key length: expected 32 bytes, got ${binary.length} bytes`);
    }

    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    // Import as CryptoKey
    const key = await crypto.subtle.importKey(
      'raw',
      bytes.buffer,
      {
        name: 'AES-GCM',
        length: 256,
      },
      true,
      ['encrypt', 'decrypt']
    );

    return key;
  } catch (error) {
    // SECURITY: Do not log key import errors as they may contain key material
    if (error instanceof KeyManagementError) {
      throw error;
    }
    throw new KeyManagementError('Failed to import encryption key. Please check the key format.', error);
  }
}

/**
 * Delete encryption key from IndexedDB
 */
export async function deleteEncryptionKey(): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.delete(KEY_ID);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);

      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log key deletion errors
    throw new Error('Failed to delete encryption key');
  }
}

/**
 * Initialize encryption key (generate and store if not exists)
 */
export async function initializeEncryptionKey(): Promise<CryptoKey> {
  const existingKey = await getEncryptionKey();
  if (existingKey) {
    return existingKey;
  }

  const newKey = await generateEncryptionKey();
  await storeEncryptionKey(newKey);
  return newKey;
}

/**
 * Validate that a key can decrypt test data
 */
export async function validateEncryptionKey(key: CryptoKey): Promise<boolean> {
  try {
    const testData = 'test-encryption-validation';
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoder = new TextEncoder();

    // Encrypt test data
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      encoder.encode(testData)
    );

    // Decrypt test data
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      encrypted
    );

    const decoder = new TextDecoder();
    const decryptedText = decoder.decode(decrypted);

    return decryptedText === testData;
  } catch (error) {
    return false;
  }
}

/**
 * Store a per-resume encryption key in IndexedDB
 */
export async function storeResumeKey(resumeId: string, key: CryptoKey): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    // Export key to raw format for storage
    const exportedKey = await crypto.subtle.exportKey('raw', key);

    return new Promise((resolve, reject) => {
      const request = store.put(exportedKey, `${RESUME_KEY_PREFIX}${resumeId}`);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);

      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log resume key storage errors
    throw new Error('Failed to store resume encryption key');
  }
}

/**
 * Retrieve a per-resume encryption key from IndexedDB
 */
export async function getResumeKey(resumeId: string): Promise<CryptoKey | null> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.get(`${RESUME_KEY_PREFIX}${resumeId}`);

      request.onsuccess = async () => {
        const rawKey = request.result;
        if (!rawKey) {
          resolve(null);
          return;
        }

        try {
          // Import raw key back to CryptoKey
          const key = await crypto.subtle.importKey(
            'raw',
            rawKey,
            {
              name: 'AES-GCM',
              length: 256,
            },
            true,
            ['encrypt', 'decrypt']
          );
          resolve(key);
        } catch (error) {
          reject(error);
        }
      };

      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log resume key retrieval errors
    return null;
  }
}

/**
 * Check if a per-resume encryption key exists
 */
export async function hasResumeKey(resumeId: string): Promise<boolean> {
  const key = await getResumeKey(resumeId);
  return key !== null;
}

/**
 * Delete a per-resume encryption key from IndexedDB
 */
export async function deleteResumeKey(resumeId: string): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.delete(`${RESUME_KEY_PREFIX}${resumeId}`);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);

      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    // SECURITY: Do not log resume key deletion errors
    throw new Error('Failed to delete resume encryption key');
  }
}

/**
 * Export all keys (master key + all per-resume keys) as a JSON string
 * This allows backing up and restoring all encryption keys
 */
export async function exportAllKeys(): Promise<string> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.getAllKeys();

      request.onsuccess = async () => {
        const allKeys = request.result;
        const exportData: { [key: string]: string } = {};

        try {
          // Export each key
          for (const keyId of allKeys) {
            const getRequest = store.get(keyId);
            await new Promise<void>((resolveGet, rejectGet) => {
              getRequest.onsuccess = async () => {
                const rawKey = getRequest.result;
                if (rawKey) {
                  // Convert raw key to base64
                  const keyArray = new Uint8Array(rawKey);
                  let binary = '';
                  for (let i = 0; i < keyArray.byteLength; i++) {
                    binary += String.fromCharCode(keyArray[i]);
                  }
                  exportData[keyId as string] = btoa(binary);
                }
                resolveGet();
              };
              getRequest.onerror = () => rejectGet(getRequest.error);
            });
          }

          resolve(JSON.stringify(exportData));
        } catch (error) {
          reject(error);
        }
      };

      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => db.close();
    });
  } catch (error) {
    throw new KeyManagementError('Failed to export all keys', error);
  }
}

/**
 * Import all keys (master key + all per-resume keys) from a JSON string
 * This restores all encryption keys from a backup
 */
export async function importAllKeys(jsonData: string): Promise<void> {
  try {
    const importData = JSON.parse(jsonData);

    if (typeof importData !== 'object' || importData === null) {
      throw new KeyManagementError('Invalid import data format');
    }

    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    const promises: Promise<void>[] = [];

    for (const [keyId, base64Key] of Object.entries(importData)) {
      if (typeof base64Key !== 'string') {
        continue;
      }

      // Validate base64 format
      const base64Regex = /^[A-Za-z0-9+/]+=*$/;
      if (!base64Regex.test(base64Key.trim())) {
        throw new KeyManagementError(`Invalid key format for ${keyId}: must be valid base64`);
      }

      // Decode base64 to ArrayBuffer
      const binary = atob(base64Key.trim());

      // Validate key length (256 bits = 32 bytes)
      if (binary.length !== 32) {
        throw new KeyManagementError(`Invalid key length for ${keyId}: expected 32 bytes, got ${binary.length} bytes`);
      }

      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      // Store the raw key in IndexedDB
      promises.push(
        new Promise((resolve, reject) => {
          const request = store.put(bytes.buffer, keyId);
          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
        })
      );
    }

    await Promise.all(promises);

    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => {
        db.close();
        resolve();
      };
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    if (error instanceof KeyManagementError) {
      throw error;
    }
    throw new KeyManagementError('Failed to import all keys', error);
  }
}

