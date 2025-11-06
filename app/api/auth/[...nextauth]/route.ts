import { handlers } from '@/auth';

// Export NextAuth handlers directly
// Note: Rate limiting is NOT applied here because:
// 1. OAuth flow makes multiple legitimate requests (signin, callback, session, csrf)
// 2. GitHub OAuth provider already has rate limiting and abuse protection
// 3. Applying rate limiting here would block legitimate login attempts
export const { GET, POST } = handlers;

