import { StackServerApp } from "@stackframe/stack";
import { NextRequest, NextResponse } from 'next/server';

// Create a separate Stack instance for middleware to avoid circular dependencies
const middlewareStackApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
  urls: {
    signIn: "/handler/signin",
    afterSignIn: "/dashboard",
    afterSignOut: "/",
  },
});

export async function middleware(req: NextRequest) {
  const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard');
  const isOnAPI = req.nextUrl.pathname.startsWith('/api');

  // Define public routes that don't require authentication checks
  const publicRoutes = [
    '/r/', // Shared resume viewer (public access)
    '/pdf-render/', // PDF rendering pages (used by Puppeteer)
    '/api/pdf-render/', // PDF rendering API (used by Puppeteer client components)
    '/api/public/', // Public resume viewing
    '/api/alpha-access/', // Access request and verification
    '/handler/', // Stack Auth handler
  ];

  const isPublicRoute = publicRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  );

  // Skip authentication for public routes (no Stack Auth API call)
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Only call Stack Auth for routes that need authentication
  const user = await middlewareStackApp.getUser();
  const isLoggedIn = !!user;

  // Protect dashboard routes
  if (isOnDashboard && !isLoggedIn) {
    return NextResponse.redirect(new URL('/handler/signin', req.nextUrl));
  }

  // Protect private API routes
  if (isOnAPI && !isLoggedIn) {
    return new NextResponse(
      JSON.stringify({ error: 'Unauthorized' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  // Now includes /api/* routes for protection
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

