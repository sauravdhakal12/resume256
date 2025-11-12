/**
 * Formats a URL for display by removing protocol and www prefix
 * Example: https://www.linkedin.com/in/dautovicharis/ -> linkedin.com/in/dautovicharis
 *
 * @param url - The full URL to format
 * @returns The formatted URL without protocol and www
 */
export function formatUrlForDisplay(url: string): string {
  if (!url) return '';

  try {
    // Remove protocol (http://, https://, etc.)
    let formatted = url.replace(/^https?:\/\//, '');

    // Remove www. prefix
    formatted = formatted.replace(/^www\./, '');

    // Remove trailing slash if present
    formatted = formatted.replace(/\/$/, '');

    return formatted;
  } catch {
    // If any error occurs, return the original URL
    return url;
  }
}

/**
 * Normalizes a URL by ensuring it has a protocol
 * This prevents URLs from being treated as relative paths
 * Example: github.com/username -> https://github.com/username
 *
 * @param url - The URL to normalize
 * @returns The URL with protocol (defaults to https://)
 */
export function normalizeUrl(url: string): string {
  if (!url) return '';

  try {
    // If URL already has a protocol, return as-is
    if (/^https?:\/\//i.test(url)) {
      return url;
    }

    // Add https:// protocol
    return `https://${url}`;
  } catch {
    // If any error occurs, return the original URL
    return url;
  }
}

