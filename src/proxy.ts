import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxy
 * 
 * Authentication is handled by: getAuthenticatedUser() in each route handler
 * 
 */
export async function proxy(_req: NextRequest) {
  return NextResponse.next();
}
