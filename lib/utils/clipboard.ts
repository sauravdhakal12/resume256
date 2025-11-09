/**
 * Reliable clipboard copy using execCommand method
 * This method works in production without requiring clipboard permissions
 * @param text - The text to copy to clipboard
 * @returns true if successful, false otherwise
 */
export function copyToClipboard(text: string): boolean {
  try {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = text;

    // Make it invisible and non-interactive
    textarea.style.position = 'fixed';
    textarea.style.left = '-999999px';
    textarea.style.top = '-999999px';
    textarea.setAttribute('readonly', '');

    document.body.appendChild(textarea);

    // Select the text
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    // Try to copy
    const successful = document.execCommand('copy');

    // Clean up
    document.body.removeChild(textarea);

    return successful;
  } catch (err) {
    // SECURITY: Don't log full error object - could contain sensitive data being copied
    console.error('Copy to clipboard failed');
    return false;
  }
}

