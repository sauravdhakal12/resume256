/**
 * Web Worker for AES-GCM decryption
 * Offloads decryption operations from the main thread to keep UI responsive
 * Handles resume title decryption for dashboard cards
 */

/**
 * Convert base64 string to ArrayBuffer
 */
function base64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Import a CryptoKey from raw bytes
 */
async function importKey(rawKeyBytes) {
  return await crypto.subtle.importKey(
    'raw',
    rawKeyBytes,
    {
      name: 'AES-GCM',
      length: 256,
    },
    false, // Not extractable in worker
    ['decrypt']
  );
}

/**
 * Decrypt data using AES-256-GCM
 * @param {ArrayBuffer} rawKeyBytes - Raw key bytes
 * @param {string} ciphertext - Base64 encoded ciphertext
 * @param {string} iv - Base64 encoded initialization vector
 * @returns {Promise<string>} Decrypted text
 */
async function decryptData(rawKeyBytes, ciphertext, iv) {
  // Import the key
  const key = await importKey(rawKeyBytes);

  // Decode base64 to ArrayBuffer
  const ciphertextBuffer = base64ToArrayBuffer(ciphertext);
  const ivBuffer = base64ToArrayBuffer(iv);

  // Validate IV length (must be 12 bytes for AES-GCM)
  if (ivBuffer.byteLength !== 12) {
    throw new Error(`Invalid IV length: expected 12 bytes, got ${ivBuffer.byteLength} bytes`);
  }

  // Decrypt
  const decryptedBuffer = await crypto.subtle.decrypt(
    {
      name: 'AES-GCM',
      iv: ivBuffer,
    },
    key,
    ciphertextBuffer
  );

  // Decode to string
  const decoder = new TextDecoder();
  return decoder.decode(decryptedBuffer);
}

// Handle messages from the main thread
self.addEventListener('message', async (event) => {
  const { type, id, data } = event.data;

  try {
    if (type === 'decrypt') {
      const { rawKeyBytes, ciphertext, iv } = data;
      const decryptedText = await decryptData(rawKeyBytes, ciphertext, iv);

      self.postMessage({
        type: 'decrypt',
        id,
        success: true,
        result: decryptedText,
      });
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

