import type { NextAuthConfig } from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const authConfig = {
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/unauthorized',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Multi-user support: Allow any GitHub user to sign in
      // Each user will only see their own resumes (isolated by owner_id)
      return true;
    },
    async jwt({ token, account, profile }) {
      // Store GitHub user ID in token for multi-user support
      // This ID is used to isolate resumes per user (not PII)
      if (account && profile) {
        // GitHub provides a unique numeric user ID
        token.userId = String((profile as any).id);
      }
      return token;
    },
    async session({ session, token }) {
      // Add userId to session so it's available in API routes
      if (token.userId) {
        session.user.id = token.userId as string;
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith('/admin');

      if (isOnAdmin) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      }

      return true;
    },
  },
} satisfies NextAuthConfig;

