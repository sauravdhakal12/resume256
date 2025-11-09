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
  const user = await middlewareStackApp.getUser();
  const isLoggedIn = !!user;
  const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard');
  const isOnAPI = req.nextUrl.pathname.startsWith('/api');

  // Define public API routes that don't require authentication
  const publicAPIRoutes = [
    '/api/public/', // Public resume viewing
    '/handler/', // Stack Auth handler
  ];

  const isPublicAPI = publicAPIRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  );

  // Protect dashboard routes
  if (isOnDashboard && !isLoggedIn) {
    return NextResponse.redirect(new URL('/handler/signin', req.nextUrl));
  }

  // Protect private API routes (except public endpoints)
  if (isOnAPI && !isPublicAPI && !isLoggedIn) {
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

