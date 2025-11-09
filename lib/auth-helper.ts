import { stackServerApp } from '@/src/stack';

/**
 * Get the authenticated user from Stack Auth
 * Returns the user object with id if authenticated, null otherwise
 */
export async function getAuthenticatedUser() {
  const user = await stackServerApp.getUser();
  
  if (!user) {
    return null;
  }

  // Return user with id for database isolation
  return {
    id: user.id,
    email: user.primaryEmail,
    name: user.displayName,
  };
}

