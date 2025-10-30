import { nanoid, customAlphabet } from 'nanoid';

/**
 * Validate if a string is a valid alias for share links
 * Aliases must be URL-safe and user-friendly
 *
 * Rules:
 * - 3-50 characters long
 * - Only lowercase letters, numbers, hyphens, and underscores
 * - Must start with a letter or number
 * - Cannot end with a hyphen or underscore
 *
 * @param alias - The alias to validate
 * @returns true if valid, false otherwise
 */
export function isValidAlias(alias: string): boolean {
  if (!alias || alias.length < 3 || alias.length > 50) {
    return false;
  }

  // Must match pattern: starts with alphanumeric, contains only alphanumeric/hyphen/underscore, ends with alphanumeric
  const aliasPattern = /^[a-z0-9][a-z0-9_-]*[a-z0-9]$|^[a-z0-9]$/;
  return aliasPattern.test(alias);
}

/**
 * Sanitize an alias by converting to lowercase and replacing invalid characters
 *
 * @param alias - The alias to sanitize
 * @returns Sanitized alias
 */
export function sanitizeAlias(alias: string): string {
  return alias
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-') // Replace invalid chars with hyphens
    .replace(/^[^a-z0-9]+/, '') // Remove leading invalid chars
    .replace(/[^a-z0-9]+$/, '') // Remove trailing invalid chars
    .replace(/[-_]{2,}/g, '-') // Replace multiple hyphens/underscores with single hyphen
    .slice(0, 50); // Limit length
}

/**
 * Generate a short, URL-safe token for share links (fallback when no alias provided)
 * Uses nanoid with a custom alphabet to ensure URL safety and readability
 *
 * Token characteristics:
 * - 10 characters long (provides ~53 bits of entropy)
 * - URL-safe characters only (no special encoding needed)
 * - Case-sensitive alphanumeric (excludes similar-looking characters)
 * - Collision probability is extremely low (1% after ~4M IDs)
 *
 * @returns A short, unique token string
 */
export function generateShortToken(): string {
  // Use a custom alphabet that excludes similar-looking characters
  // Excludes: 0, O, I, l to avoid confusion
  const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  const generate = customAlphabet(alphabet, 10);

  return generate();
}

