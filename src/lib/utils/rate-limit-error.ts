/**
 * Utility functions for handling rate limit errors
 */

/**
 * Format retry time in human-readable format
 * @param retryAfter - Seconds until retry is allowed
 * @returns Human-readable wait time string
 */
export function formatRetryTime(retryAfter: number): string {
  return retryAfter < 60
    ? `${retryAfter} seconds`
    : `${Math.ceil(retryAfter / 60)} minutes`;
}

/**
 * Create a rate limit error message
 * @param retryAfter - Seconds until retry is allowed
 * @returns Formatted error message
 */
export function createRateLimitErrorMessage(retryAfter: number): string {
  const waitTime = formatRetryTime(retryAfter);
  return `Too many requests. Please wait ${waitTime} before trying again.`;
}

/**
 * Handle rate limit error from API response
 * @param response - Fetch Response object
 * @returns Error message if rate limited, null otherwise
 */
export async function handleRateLimitError(response: Response): Promise<string | null> {
  if (response.status === 429) {
    const errorData = await response.json();
    const retryAfter = errorData.retryAfter || 0;
    return createRateLimitErrorMessage(retryAfter);
  }
  return null;
}
