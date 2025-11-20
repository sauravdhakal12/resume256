import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import crypto from 'crypto';
import { Resend } from 'resend';
import AlphaAccessVerificationEmail from '@/components/email/AlphaAccessVerificationEmail';
import { Feature, isFeatureEnabled, checkFeatureAccess } from '@/lib/config/features';
import { accessRequestRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';

const resend = new Resend(process.env.RESEND_API_KEY);

// POST /api/alpha-access/request - Submit access request
export async function POST(request: NextRequest) {
  // Check if REQUEST_ACCESS feature is enabled
  if (!isFeatureEnabled(Feature.REQUEST_ACCESS)) {
    const check = checkFeatureAccess(Feature.REQUEST_ACCESS);
    return NextResponse.json(
      { error: 'Not Found', message: check.reason },
      { status: 404 }
    );
  }

  // RATE LIMITING: 3 requests per hour per IP to prevent email spam and abuse
  const identifier = getClientIdentifier(request);
  const rateLimitResult = await accessRequestRateLimit.limit(identifier);

  if (!rateLimitResult.success) {
    return NextResponse.json(
      {
        error: formatRateLimitError(rateLimitResult.reset),
        retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': rateLimitResult.limit.toString(),
          'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
          'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
          'Retry-After': Math.ceil((rateLimitResult.reset - Date.now()) / 1000).toString(),
        },
      }
    );
  }

  try {
    const body = await request.json();
    const { email } = body;

    // Validate input
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingRequest = await sql`
      SELECT * FROM access_requests WHERE email = ${email}
    `;

    if (existingRequest.rows.length > 0) {
      const existing = existingRequest.rows[0];
      
      // If already verified, inform user
      if (existing.verified) {
        return NextResponse.json(
          { error: 'This email has already been verified. Please wait for approval.' },
          { status: 400 }
        );
      }

      // If token expired, allow re-request
      const expiresAt = new Date(existing.expires_at);
      if (expiresAt > new Date()) {
        return NextResponse.json(
          { error: 'A verification email was already sent to this address. Please check your inbox.' },
          { status: 400 }
        );
      }

      // Token expired, delete old request and allow new one
      await sql`DELETE FROM access_requests WHERE email = ${email}`;
    }

    // Generate verification token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Save to database
    await sql`
      INSERT INTO access_requests (email, token, expires_at)
      VALUES (${email}, ${token}, ${expiresAt.toISOString()})
    `;

    // Build verification link
    const host = request.headers.get('host') || 'localhost:3000';
    const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
    const verificationLink = `${proto}://${host}/verify-access?token=${token}`;

    // Send verification email
    // Pre-render React email to HTML to avoid SDK-side rendering issues
    const { renderToStaticMarkup } = await import('react-dom/server');
    const emailHtml = renderToStaticMarkup(
      AlphaAccessVerificationEmail({ verificationLink })
    );

    try {
      const emailResult = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'noreply@resume256.com',
        to: email,
        subject: 'Verify your Resume256 access request',
        html: emailHtml,
      });

      console.log('Email sent successfully:', emailResult);
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // Log detailed error information
      if (emailError instanceof Error) {
        console.error('Email error message:', emailError.message);
        console.error('Email error stack:', emailError.stack);
      }
      // Delete the database entry since email failed
      await sql`DELETE FROM access_requests WHERE email = ${email}`;

      return NextResponse.json(
        { error: 'Failed to send verification email. Please try again later or contact support.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Verification email sent. Please check your inbox.',
    });
  } catch (error) {
    console.error('Error processing access request:', error);
    return NextResponse.json(
      { error: 'Failed to process request. Please try again later.' },
      { status: 500 }
    );
  }
}

