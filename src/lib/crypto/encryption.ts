/**
 * Client-side encryption utilities using Web Crypto API
 * Implements AES-256-GCM encryption for resume data
 *
 * Two encryption modes:
 * 1. Master key mode: Single key stored in IndexedDB for admin-only access
 * 2. Per-resume key mode: Unique key per resume, shared via URL fragment for public sharing
 */

import { ResumeContent } from '../types';

export interface EncryptedData {
  ciphertext: string; // base64 encoded encrypted data
  iv: string; // base64 encoded initialization vector
}

export interface EncryptionResult {
  encryptedTitle: EncryptedData;
  encryptedContent: EncryptedData;
  key?: string; // base64 encoded key (only for shareable resumes)
}

export class EncryptionError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'EncryptionError';
  }
}

export class DecryptionError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'DecryptionError';
  }
}

/**
 * Convert ArrayBuffer to base64 string
 */
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Convert base64 string to ArrayBuffer
 */
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Validate encrypted data structure
 */
export function isValidEncryptedData(data: unknown): data is EncryptedData {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const encrypted = data as Partial<EncryptedData>;

  // Check required fields exist and are strings
  if (typeof encrypted.ciphertext !== 'string' || typeof encrypted.iv !== 'string') {
    return false;
  }

  // Check base64 format (basic validation)
  const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
  if (!base64Regex.test(encrypted.ciphertext) || !base64Regex.test(encrypted.iv)) {
    return false;
  }

  return true;
}

/**
 * Generate a random initialization vector (IV) for AES-GCM
 */
function generateIV(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(12)); // 12 bytes for GCM
}

/**
 * Generate a new encryption key for a resume (DEK - Data Encryption Key)
 * This key can be shared via URL fragment for public access
 */
export async function generateResumeKey(): Promise<CryptoKey> {
  return await crypto.subtle.generateKey(
    {
      name: 'AES-GCM',
      length: 256,
    },
    true, // extractable - so we can export it for sharing
    ['encrypt', 'decrypt']
  );
}

/**
 * Export a CryptoKey to base64 string (for sharing via URL)
 */
export async function exportKeyToBase64(key: CryptoKey): Promise<string> {
  const exported = await crypto.subtle.exportKey('raw', key);
  return arrayBufferToBase64(exported);
}

/**
 * Import a CryptoKey from base64 string (from URL fragment)
 */
export async function importKeyFromBase64(base64Key: string): Promise<CryptoKey> {
  const keyData = base64ToArrayBuffer(base64Key);
  return await crypto.subtle.importKey(
    'raw',
    keyData,
    {
      name: 'AES-GCM',
      length: 256,
    },
    true,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypt data using AES-256-GCM
 */
export async function encryptData(
  data: string,
  key: CryptoKey
): Promise<EncryptedData> {
  if (!data) {
    throw new EncryptionError('Data to encrypt cannot be empty');
  }

  if (!key) {
    throw new EncryptionError('Encryption key is required');
  }

  if (key.type !== 'secret' || !key.usages.includes('encrypt')) {
    throw new EncryptionError('Invalid encryption key: must be a secret key with encrypt usage');
  }

  try {
    const iv = generateIV();
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(data);

    const encryptedBuffer = await crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv: iv as BufferSource,
      },
      key,
      encodedData
    );

    return {
      ciphertext: arrayBufferToBase64(encryptedBuffer),
      iv: arrayBufferToBase64(iv.buffer as ArrayBuffer),
    };
  } catch (error) {
    // Do not log error details as they may contain sensitive plaintext data
    throw new EncryptionError('Failed to encrypt data', error);
  }
}

/**
 * Decrypt data using AES-256-GCM
 */
export async function decryptData(
  encryptedData: EncryptedData,
  key: CryptoKey
): Promise<string> {
  // Validate encrypted data structure
  if (!isValidEncryptedData(encryptedData)) {
    throw new DecryptionError('Invalid encrypted data structure');
  }

  if (!key) {
    throw new DecryptionError('Decryption key is required');
  }

  if (key.type !== 'secret' || !key.usages.includes('decrypt')) {
    throw new DecryptionError('Invalid decryption key: must be a secret key with decrypt usage');
  }

  try {
    const ciphertext = base64ToArrayBuffer(encryptedData.ciphertext);
    const iv = base64ToArrayBuffer(encryptedData.iv);

    // Validate IV length (must be 12 bytes for AES-GCM)
    if (iv.byteLength !== 12) {
      throw new DecryptionError(`Invalid IV length: expected 12 bytes, got ${iv.byteLength} bytes`);
    }

    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: iv as BufferSource,
      },
      key,
      ciphertext
    );

    const decoder = new TextDecoder();
    return decoder.decode(decryptedBuffer);
  } catch (error) {
    // Do not log error details as they may contain sensitive decrypted data or key information
    if (error instanceof Error && error.message.includes('operation-specific reason')) {
      throw new DecryptionError('Failed to decrypt data. The encryption key may be incorrect or the data may be corrupted.', error);
    }
    throw new DecryptionError('Failed to decrypt data', error);
  }
}

/**
 * Encrypt resume title and content
 * @param title - Resume title
 * @param content - Resume content object
 * @param key - Encryption key (optional - if not provided, generates a new key for sharing)
 * @param shareable - If true, generates a new key and includes it in the result
 */
export async function encryptResume(
  title: string,
  content: unknown,
  key?: CryptoKey,
  shareable: boolean = false
): Promise<EncryptionResult> {
  // If shareable and no key provided, generate a new key
  let encryptionKey = key;
  let exportedKey: string | undefined;

  if (shareable && !key) {
    encryptionKey = await generateResumeKey();
    exportedKey = await exportKeyToBase64(encryptionKey);
  } else if (!encryptionKey) {
    throw new EncryptionError('Encryption key is required');
  }

  const encryptedTitle = await encryptData(title, encryptionKey);
  const encryptedContent = await encryptData(JSON.stringify(content), encryptionKey);

  return {
    encryptedTitle,
    encryptedContent,
    key: exportedKey,
  };
}

/**
 * Decrypt just the resume title (for list views)
 */
export async function decryptResumeTitle(
  encryptedTitle: EncryptedData,
  key: CryptoKey
): Promise<string> {
  return await decryptData(encryptedTitle, key);
}

/**
 * Decrypt resume title and content
 */
export async function decryptResume(
  encryptedTitle: EncryptedData,
  encryptedContent: EncryptedData,
  key: CryptoKey
): Promise<{ title: string; content: ResumeContent }> {
  const title = await decryptData(encryptedTitle, key);
  const contentStr = await decryptData(encryptedContent, key);
  const content = JSON.parse(contentStr) as ResumeContent;

  return { title, content };
}

/**
 * Check if Web Crypto API is available
 */
export function isCryptoSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.crypto &&
    window.crypto.subtle !== undefined
  );
}

/**
 * Validate that a key can encrypt and decrypt test data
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
  } catch (_error) {
    return false;
  }
}

// Aliases for backward compatibility with key-manager.ts
export const generateEncryptionKey = generateResumeKey;
export const exportEncryptionKey = exportKeyToBase64;
export const importEncryptionKey = importKeyFromBase64;

