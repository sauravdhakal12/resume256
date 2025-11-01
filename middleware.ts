import { auth } from './auth';

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isOnAdmin = req.nextUrl.pathname.startsWith('/admin');
  const isOnAPI = req.nextUrl.pathname.startsWith('/api');

  // Define public API routes that don't require authentication
  const publicAPIRoutes = [
    '/api/auth/', // NextAuth endpoints
    '/api/public/', // Public resume viewing
  ];

  const isPublicAPI = publicAPIRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  );

  // Protect admin routes
  if (isOnAdmin && !isLoggedIn) {
    return Response.redirect(new URL('/auth/signin', req.nextUrl));
  }

  // Protect private API routes (except public endpoints)
  if (isOnAPI && !isPublicAPI && !isLoggedIn) {
    return new Response(
      JSON.stringify({ error: 'Unauthorized' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  return undefined;
});

export const config = {
  // Now includes /api/* routes for protection
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

