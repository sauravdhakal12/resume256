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
  } catch (error) {
    // If any error occurs, return the original URL
    return url;
  }
}

