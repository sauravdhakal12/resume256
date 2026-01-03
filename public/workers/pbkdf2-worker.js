/**
 * Web Worker for PBKDF2 key derivation
 * Offloads expensive PBKDF2 computation from the main thread
 * Only handles the KEK derivation - the actual wrap/unwrap happens on main thread
 */

const PBKDF2_ITERATIONS = 310000;
const PBKDF2_HASH = 'SHA-256';
const KEY_LENGTH = 256;

/**
 * Derive a Key Encryption Key (KEK) from password using PBKDF2
 * Returns the raw key material that can be imported on the main thread
 */
async function deriveKEK(password, salt) {
  const encoder = new TextEncoder();
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  // Derive the KEK with extractable=true so we can export it
  const kek = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: PBKDF2_ITERATIONS,
      hash: PBKDF2_HASH,
    },
    passwordKey,
    {
      name: 'AES-GCM',
      length: KEY_LENGTH,
    },
    true, // Extractable - so we can export and transfer to main thread
    ['wrapKey', 'unwrapKey']
  );

  // Export the key as raw bytes
  const rawKey = await crypto.subtle.exportKey('raw', kek);
  return rawKey;
}

// Handle messages from the main thread
self.addEventListener('message', async (event) => {
  const { type, id, data } = event.data;

  try {
    if (type === 'deriveKEK') {
      const rawKey = await deriveKEK(data.password, data.salt);

      self.postMessage({
        type: 'deriveKEK',
        id,
        success: true,
        result: rawKey,
      }, [rawKey]); // Transfer the ArrayBuffer
    } else {
      throw new Error(`Unknown message type: ${type}`);
    }
  } catch (error) {
    self.postMessage({
      type,
      id,
      success: false,
      error: error.message,
    });
  }
});

