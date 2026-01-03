/**
 * Crypto module barrel exports.
 * 
 * Import from '@/lib/crypto' for clean access to all crypto functionality.
 */

// Types
export type { EncryptedData, EncryptionResult, WrappedKeyData } from './types';

// Core encryption
export {
    generateResumeKey,
    exportKeyToBase64,
    importKeyFromBase64,
    encryptData,
    decryptData,
    encryptResume,
    decryptResume,
    decryptResumeTitle,
    isCryptoSupported,
    validateEncryptionKey,
    isValidEncryptedData,
    // Aliases
    generateEncryptionKey,
    exportEncryptionKey,
    importEncryptionKey,
} from './encryption';

// Key derivation
export {
    deriveDeviceWrappingSecret,
    deriveKEK,
    wrapKey,
    unwrapKey,
} from './key-derivation';

// Key storage
export {
    storeMasterKeySecurely,
    getMasterKeySecurely,
    hasMasterKeySecurely,
    deleteMasterKeySecurely,
    storeResumeKeySecurely,
    getResumeKeySecurely,
    deleteResumeKeySecurely,
    getAllResumeKeyIds,
    deleteAllKeysSecurely,
    exportAllKeys,
} from './key-storage';

// React context
export { EncryptionProvider, useEncryption } from './encryption-context';

// Worker managers
export {
    deriveKEKInWorker,
    isWorkerSupported,
    prewarmWorker,
} from './workers/pbkdf2-manager';

export {
    decryptInWorker,
    isDecryptionWorkerSupported,
    prewarmDecryptionWorker,
} from './workers/decryption-manager';
