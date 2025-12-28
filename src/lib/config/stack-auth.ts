/**
 * Shared Stack Auth configuration
 * Used by both the main app (stack.tsx) and middleware (middleware.ts)
 * to ensure consistent authentication behavior across the application.
 */
export const stackAuthConfig = {
    tokenStore: "nextjs-cookie" as const,
    urls: {
        signIn: "/handler/signin",
        afterSignIn: "/dashboard",
        afterSignOut: "/",
    },
} as const;
