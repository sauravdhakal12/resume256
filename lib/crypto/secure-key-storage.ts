/**
 * Secure key storage with password-based encryption
 * Uses PBKDF2 + AES-GCM to encrypt keys before storing in IndexedDB
 */

const DB_NAME = 'ResumeEncryptionDB';
const DB_VERSION = 2; // Increment version for schema upgrade
const STORE_NAME = 'encrypted-keys';
const MASTER_KEY_ID = 'master-key-wrapped';
const RESUME_KEY_PREFIX = 'resume-key-wrapped-';

// PBKDF2 configuration (following industry standards)
const PBKDF2_ITERATIONS = 100000; // OWASP recommendation
const PBKDF2_HASH = 'SHA-256';
const KEY_LENGTH = 256; // AES-256

export class SecureKeyStorageError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'SecureKeyStorageError';
  }
}

interface WrappedKeyData {
  wrappedKey: ArrayBuffer;
  salt: ArrayBuffer;
  iv: ArrayBuffer;
}

/**
 * Derive a password from user's GitHub ID and device UUID
 * @param userId - User's GitHub ID
 */
export async function deriveUserPassword(userId: string): Promise<string> {
  // Get or create a device-specific identifier (UUID)
  let deviceId = localStorage.getItem('device-id');
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem('device-id', deviceId);
  }

  // Combine userId + deviceId for password derivation
  return `${userId}:${deviceId}`;
}

/**
 * Initialize IndexedDB with upgraded schema
 */
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      // Create new store for encrypted keys if it doesn't exist
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}

/**
 * Derive a Key Encryption Key (KEK) from password using PBKDF2
 */
async function deriveKEK(password: string, salt: Uint8Array): Promise<CryptoKey> {
  try {
    const encoder = new TextEncoder();
    const passwordKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveKey']
    );

    const kek = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt as BufferSource,
        iterations: PBKDF2_ITERATIONS,
        hash: PBKDF2_HASH,
      },
      passwordKey,
      {
        name: 'AES-GCM',
        length: KEY_LENGTH,
      },
      false, // Not extractable
      ['wrapKey', 'unwrapKey']
    );

    return kek;
  } catch (error) {
    throw new SecureKeyStorageError('Failed to derive KEK', error);
  }
}

/**
 * Wrap (encrypt) a CryptoKey using password-based encryption
 */
export async function wrapKey(
  keyToWrap: CryptoKey,
  password: string
): Promise<WrappedKeyData> {
  try {
    // Generate random salt and IV
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    
    // Derive KEK from password
    const kek = await deriveKEK(password, salt);
    
    // Wrap the key
    const wrappedKey = await crypto.subtle.wrapKey(
      'raw',
      keyToWrap,
      kek,
      {
        name: 'AES-GCM',
        iv,
      }
    );
    
    return {
      wrappedKey,
      salt: salt.buffer,
      iv: iv.buffer,
    };
  } catch (error) {
    throw new SecureKeyStorageError('Failed to wrap key', error);
  }
}

/**
 * Unwrap (decrypt) a CryptoKey using password-based encryption
 */
export async function unwrapKey(
  wrappedData: WrappedKeyData,
  password: string
): Promise<CryptoKey> {
  try {
    const salt = new Uint8Array(wrappedData.salt);
    const iv = new Uint8Array(wrappedData.iv);
    
    // Derive KEK from password
    const kek = await deriveKEK(password, salt);
    
    // Unwrap the key
    const key = await crypto.subtle.unwrapKey(
      'raw',
      wrappedData.wrappedKey,
      kek,
      {
        name: 'AES-GCM',
        iv,
      },
      {
        name: 'AES-GCM',
        length: KEY_LENGTH,
      },
      true, // Extractable - needed for re-wrapping or export
      ['encrypt', 'decrypt']
    );
    
    return key;
  } catch (error) {
    throw new SecureKeyStorageError('Failed to unwrap key - incorrect password or corrupted data', error);
  }
}

/**
 * Store a wrapped key in IndexedDB
 */
async function storeWrappedKey(
  keyId: string,
  wrappedData: WrappedKeyData
): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      // Store wrapped key, salt, and IV
      const req1 = store.put(wrappedData.wrappedKey, keyId);
      const req2 = store.put(wrappedData.salt, `${keyId}-salt`);
      const req3 = store.put(wrappedData.iv, `${keyId}-iv`);

      req1.onerror = () => reject(req1.error);
      req2.onerror = () => reject(req2.error);
      req3.onerror = () => reject(req3.error);

      // Wait for transaction to complete before resolving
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
    throw new SecureKeyStorageError('Failed to store wrapped key', error);
  }
}

/**
 * Retrieve a wrapped key from IndexedDB
 */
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
  } catch (error) {
    return null;
  }
}

/**
 * Store master encryption key securely
 */
export async function storeMasterKeySecurely(
  key: CryptoKey,
  password: string
): Promise<void> {
  const wrappedData = await wrapKey(key, password);
  await storeWrappedKey(MASTER_KEY_ID, wrappedData);
}

/**
 * Retrieve master encryption key securely
 */
export async function getMasterKeySecurely(
  password: string
): Promise<CryptoKey | null> {
  const wrappedData = await getWrappedKey(MASTER_KEY_ID);
  if (!wrappedData) {
    return null;
  }

  try {
    return await unwrapKey(wrappedData, password);
  } catch (error) {
    // Invalid password or corrupted data
    return null;
  }
}

/**
 * Store per-resume encryption key securely
 */
export async function storeResumeKeySecurely(
  resumeId: string,
  key: CryptoKey,
  password: string
): Promise<void> {
  const wrappedData = await wrapKey(key, password);
  await storeWrappedKey(`${RESUME_KEY_PREFIX}${resumeId}`, wrappedData);
}

/**
 * Retrieve per-resume encryption key securely
 */
export async function getResumeKeySecurely(
  resumeId: string,
  password: string
): Promise<CryptoKey | null> {
  const wrappedData = await getWrappedKey(`${RESUME_KEY_PREFIX}${resumeId}`);
  if (!wrappedData) {
    return null;
  }
  
  try {
    return await unwrapKey(wrappedData, password);
  } catch (error) {
    // Invalid password or corrupted data
    return null;
  }
}

/**
 * Check if master key exists in secure storage
 */
export async function hasMasterKeySecurely(): Promise<boolean> {
  const wrappedData = await getWrappedKey(MASTER_KEY_ID);
  return wrappedData !== null;
}

/**
 * Delete master key from secure storage
 */
export async function deleteMasterKeySecurely(): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    return new Promise((resolve, reject) => {
      const req1 = store.delete(MASTER_KEY_ID);
      const req2 = store.delete(`${MASTER_KEY_ID}-salt`);
      const req3 = store.delete(`${MASTER_KEY_ID}-iv`);

      req1.onerror = () => reject(req1.error);
      req2.onerror = () => reject(req2.error);
      req3.onerror = () => reject(req3.error);

      // Wait for transaction to complete before resolving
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
    throw new SecureKeyStorageError('Failed to delete master key', error);
  }
}

/**
 * Delete per-resume key from secure storage
 */
export async function deleteResumeKeySecurely(resumeId: string): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    const keyId = `${RESUME_KEY_PREFIX}${resumeId}`;

    return new Promise((resolve, reject) => {
      const req1 = store.delete(keyId);
      const req2 = store.delete(`${keyId}-salt`);
      const req3 = store.delete(`${keyId}-iv`);

      req1.onerror = () => reject(req1.error);
      req2.onerror = () => reject(req2.error);
      req3.onerror = () => reject(req3.error);

      // Wait for transaction to complete before resolving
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
    throw new SecureKeyStorageError('Failed to delete resume key', error);
  }
}

/**
 * Get all resume key IDs from secure storage
 * Returns an array of resume IDs that have keys stored
 */
export async function getAllResumeKeyIds(): Promise<string[]> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
      const request = store.getAllKeys();

      request.onsuccess = () => {
        const allKeys = request.result as string[];
        // Filter for resume keys (not salt/iv suffixes, not master key)
        const resumeKeyIds = allKeys
          .filter(key =>
            key.startsWith(RESUME_KEY_PREFIX) &&
            !key.endsWith('-salt') &&
            !key.endsWith('-iv')
          )
          .map(key => key.replace(RESUME_KEY_PREFIX, ''));

        db.close();
        resolve(resumeKeyIds);
      };

      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  } catch (error) {
    throw new SecureKeyStorageError('Failed to get resume key IDs', error);
  }
}

/**
 * Delete all encryption keys from secure storage
 * This includes the master key and all per-resume shareable keys
 */
export async function deleteAllKeysSecurely(): Promise<void> {
  try {
    // Get all resume key IDs first
    const resumeKeyIds = await getAllResumeKeyIds();

    // Delete all resume keys
    for (const resumeId of resumeKeyIds) {
      await deleteResumeKeySecurely(resumeId);
    }

    // Delete master key
    await deleteMasterKeySecurely();
  } catch (error) {
    throw new SecureKeyStorageError('Failed to delete all keys', error);
  }
}

/**
 * Export all encryption keys (master + all resume keys) for backup
 * Returns a JSON object with all keys in base64 format
 */
export async function exportAllKeys(password: string): Promise<Record<string, string>> {
  const exportData: Record<string, string> = {};

  try {
    // Export master key
    const masterKey = await getMasterKeySecurely(password);
    if (masterKey) {
      const { exportKeyToBase64 } = await import('./encryption');
      const masterKeyBase64 = await exportKeyToBase64(masterKey);
      exportData['master-encryption-key'] = masterKeyBase64;
    }

    // Export all resume keys
    const resumeIds = await getAllResumeKeyIds();
    for (const resumeId of resumeIds) {
      const resumeKey = await getResumeKeySecurely(resumeId, password);
      if (resumeKey) {
        const { exportKeyToBase64 } = await import('./encryption');
        const resumeKeyBase64 = await exportKeyToBase64(resumeKey);
        exportData[`resume-key-${resumeId}`] = resumeKeyBase64;
      }
    }

    return exportData;
  } catch (error) {
    throw new SecureKeyStorageError('Failed to export all keys', error);
  }
}

