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

// Security headers to apply to all responses
function getSecurityHeaders() {
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://vercel.live https://api.stack-auth.com https://app.stack-auth.com https://1.1.1.1",
      "frame-src 'self'",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join('; '),
    'X-Frame-Options': 'SAMEORIGIN',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  };
}

// Helper to add security headers to any response
function addSecurityHeaders(response: NextResponse) {
  const headers = getSecurityHeaders();
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export async function proxy(req: NextRequest) {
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
    return addSecurityHeaders(NextResponse.next());
  }

  // Only call Stack Auth for routes that need authentication
  const user = await middlewareStackApp.getUser();
  const isLoggedIn = !!user;

  // Protect dashboard routes
  if (isOnDashboard && !isLoggedIn) {
    return addSecurityHeaders(NextResponse.redirect(new URL('/handler/signin', req.nextUrl)));
  }

  // Protect private API routes
  if (isOnAPI && !isLoggedIn) {
    const response = new NextResponse(
      JSON.stringify({ error: 'Unauthorized' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      }
    );
    return addSecurityHeaders(response);
  }

  return addSecurityHeaders(NextResponse.next());
}

export const config = {
  // Now includes /api/* routes for protection
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

