import { stackServerApp } from '@/src/stack';

/**
 * Get the authenticated user from Stack Auth
 * Returns the user object with id if authenticated, null otherwise
 * Blocks users who are banned or pending deletion
 */
export async function getAuthenticatedUser() {
  const user = await stackServerApp.getUser();

  if (!user) {
    return null;
  }

  // Check if user is banned or pending deletion
  const accountStatus = user.serverMetadata?.accountStatus;

  if (accountStatus === 'banned' || accountStatus === 'pending_deletion') {
    // User is banned or pending deletion - block access
    return null;
  }

  // Return user with id for database isolation
  return {
    id: user.id,
    email: user.primaryEmail,
    name: user.displayName,
  };
}

