/**
 * Client-side AES-256-GCM encryption for resume data.
 * 
 * Two modes:
 * - Master key: Single key for user's private resumes
 * - Per-resume key: Unique key per resume, shareable via URL fragment
 */

import { ResumeContent } from '../types';
import { EncryptedData, EncryptionResult } from './types';

// Re-export types for backward compatibility
export type { EncryptedData, EncryptionResult } from './types';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function isValidEncryptedData(data: unknown): data is EncryptedData {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const encrypted = data as Partial<EncryptedData>;

  if (typeof encrypted.ciphertext !== 'string' || typeof encrypted.iv !== 'string') {
    return false;
  }

  const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
  if (!base64Regex.test(encrypted.ciphertext) || !base64Regex.test(encrypted.iv)) {
    return false;
  }

  return true;
}

function generateIV(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(12));
}

export async function generateResumeKey(): Promise<CryptoKey> {
  return await crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    true, // Extractable - required for sharing via URL
    ['encrypt', 'decrypt']
  );
}

export async function exportKeyToBase64(key: CryptoKey): Promise<string> {
  const exported = await crypto.subtle.exportKey('raw', key);
  return arrayBufferToBase64(exported);
}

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

export async function encryptData(
  data: string,
  key: CryptoKey
): Promise<EncryptedData> {
  if (!data) {
    throw new Error('Data to encrypt cannot be empty');
  }

  if (!key) {
    throw new Error('Encryption key is required');
  }

  if (key.type !== 'secret' || !key.usages.includes('encrypt')) {
    throw new Error('Invalid encryption key: must be a secret key with encrypt usage');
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
    throw new Error(`Failed to encrypt data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function decryptData(
  encryptedData: EncryptedData,
  key: CryptoKey
): Promise<string> {
  if (!isValidEncryptedData(encryptedData)) {
    throw new Error('Invalid encrypted data structure');
  }

  if (!key) {
    throw new Error('Decryption key is required');
  }

  if (key.type !== 'secret' || !key.usages.includes('decrypt')) {
    throw new Error('Invalid decryption key: must be a secret key with decrypt usage');
  }

  try {
    const ciphertext = base64ToArrayBuffer(encryptedData.ciphertext);
    const iv = base64ToArrayBuffer(encryptedData.iv);

    if (iv.byteLength !== 12) {
      throw new Error(`Invalid IV length: expected 12 bytes, got ${iv.byteLength} bytes`);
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
    if (error instanceof Error && error.message.includes('operation-specific reason')) {
      throw new Error('Failed to decrypt data. The encryption key may be incorrect or the data may be corrupted.');
    }
    throw new Error(`Failed to decrypt data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function encryptResume(
  title: string,
  content: unknown,
  key?: CryptoKey,
  shareable: boolean = false
): Promise<EncryptionResult> {
  let encryptionKey = key;
  let exportedKey: string | undefined;

  if (shareable && !key) {
    encryptionKey = await generateResumeKey();
    exportedKey = await exportKeyToBase64(encryptionKey);
  } else if (!encryptionKey) {
    throw new Error('Encryption key is required');
  }

  const encryptedTitle = await encryptData(title, encryptionKey);
  const encryptedContent = await encryptData(JSON.stringify(content), encryptionKey);

  return {
    encryptedTitle,
    encryptedContent,
    key: exportedKey,
  };
}

export async function decryptResumeTitle(
  encryptedTitle: EncryptedData,
  key: CryptoKey
): Promise<string> {
  return await decryptData(encryptedTitle, key);
}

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

export function isCryptoSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.crypto &&
    window.crypto.subtle !== undefined
  );
}

export async function validateEncryptionKey(key: CryptoKey): Promise<boolean> {
  try {
    const testData = 'test-encryption-validation';
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoder = new TextEncoder();

    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      encoder.encode(testData)
    );

    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      encrypted
    );

    const decoder = new TextDecoder();
    const decryptedText = decoder.decode(decrypted);

    return decryptedText === testData;
  } catch {
    return false;
  }
}

// Aliases used by EncryptionKeySetup component
export const generateEncryptionKey = generateResumeKey;
export const exportEncryptionKey = exportKeyToBase64;
export const importEncryptionKey = importKeyFromBase64;

