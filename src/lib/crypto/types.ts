/**
 * Shared types for the crypto module.
 */

export interface EncryptedData {
    ciphertext: string;
    iv: string;
}

export interface EncryptionResult {
    encryptedTitle: EncryptedData;
    encryptedContent: EncryptedData;
    key?: string;
}

export interface WrappedKeyData {
    wrappedKey: ArrayBuffer;
    salt: ArrayBuffer;
    iv: ArrayBuffer;
}
