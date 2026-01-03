/**
 * PBKDF2 key derivation and device binding.
 * 
 * Handles deriving Key Encryption Keys (KEK) from device-bound secrets,
 * and wrapping/unwrapping encryption keys for secure storage.
 */

import { deriveKEKInWorker, isWorkerSupported } from './workers/pbkdf2-manager';
import { WrappedKeyData } from './types';

const PBKDF2_ITERATIONS = 310000;
const PBKDF2_HASH = 'SHA-256';
const KEY_LENGTH = 256;

/**
 * Derives a device-bound wrapping secret from userId and a persistent deviceId.
 * WARNING: This is NOT a true password - the deviceId is stored in localStorage
 * and can be read by any JavaScript on the page (XSS vulnerable).
 * This provides device binding, not cryptographic secrecy.
 */
export function deriveDeviceWrappingSecret(userId: string): string {
    let deviceId = localStorage.getItem('device-id');
    if (!deviceId) {
        deviceId = crypto.randomUUID();
        localStorage.setItem('device-id', deviceId);
    }
    return `${userId}:${deviceId}`;
}

/**
 * Derive a Key Encryption Key (KEK) from a password using PBKDF2.
 * Uses Web Worker when available to keep UI responsive.
 */
export async function deriveKEK(password: string, salt: Uint8Array): Promise<CryptoKey> {
    try {
        if (isWorkerSupported()) {
            try {
                const rawKey = await deriveKEKInWorker(password, salt);

                const kek = await crypto.subtle.importKey(
                    'raw',
                    rawKey,
                    { name: 'AES-GCM', length: KEY_LENGTH },
                    false,
                    ['wrapKey', 'unwrapKey']
                );

                return kek;
            } catch (workerError) {
                console.warn('Worker PBKDF2 failed, falling back to main thread:', workerError);
            }
        }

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
            false, // KEK is never extractable - only used for wrap/unwrap
            ['wrapKey', 'unwrapKey']
        );

        return kek;
    } catch (error) {
        throw new Error(`Failed to derive KEK: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

/**
 * Wrap (encrypt) a CryptoKey using password-based encryption.
 */
export async function wrapKey(
    keyToWrap: CryptoKey,
    password: string
): Promise<WrappedKeyData> {
    try {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const kek = await deriveKEK(password, salt);

        const wrappedKey = await crypto.subtle.wrapKey(
            'raw',
            keyToWrap,
            kek,
            { name: 'AES-GCM', iv }
        );

        return {
            wrappedKey,
            salt: salt.buffer,
            iv: iv.buffer,
        };
    } catch (error) {
        throw new Error(`Failed to wrap key: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

/**
 * Unwrap (decrypt) a CryptoKey using password-based encryption.
 */
export async function unwrapKey(
    wrappedData: WrappedKeyData,
    password: string
): Promise<CryptoKey> {
    try {
        const salt = new Uint8Array(wrappedData.salt);
        const iv = new Uint8Array(wrappedData.iv);
        const kek = await deriveKEK(password, salt);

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
            // Note: extractable must be true because decryption workers need raw key bytes.
            // This is a tradeoff: better UX (responsive UI) vs. slightly increased XSS risk.
            // The key is still protected by device-bound wrapping when at rest.
            true,
            ['encrypt', 'decrypt']
        );

        return key;
    } catch (error) {
        throw new Error(`Failed to unwrap key - incorrect password or corrupted data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
