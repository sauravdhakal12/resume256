/**
 * Validation constants for API input validation
 *
 * SECURITY: These limits prevent DoS attacks and storage exhaustion
 */

// Encrypted data size limits
export const MAX_ENCRYPTED_TITLE_SIZE = 2 * 1024; // 2KB
export const MAX_ENCRYPTED_CONTENT_SIZE = 2 * 1024 * 1024; // 2MB

/**
 * Rationale for size limits:
 *
 * Title (2KB):
 * - Typical resume title: 20-50 characters
 * - Encrypted with AES-256-GCM + base64: ~200 bytes
 * - 2KB provides 10x headroom
 *
 * Content (2MB):
 * - Typical resume JSON: 10-50KB
 * - Encrypted with AES-256-GCM + base64: ~15KB (typical) to ~55KB (very detailed)
 * - 2MB provides 37x headroom for very detailed resumes
 * - Allows for extensive experience (15+ years), projects, and formatting
 */

