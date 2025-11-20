import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { Resend } from 'resend';
import AlphaAccessNotificationEmail from '@/components/email/AlphaAccessNotificationEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

// GET /api/alpha-access/verify?token=xxx - Verify email token
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        { error: 'Verification token is required' },
        { status: 400 }
      );
    }

    // Find the request by token
    const result = await sql`
      SELECT * FROM alpha_access_requests WHERE token = ${token}
    `;

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid verification token' },
        { status: 404 }
      );
    }

    const accessRequest = result.rows[0];

    // Check if already verified
    if (accessRequest.verified) {
      return NextResponse.json({
        success: true,
        message: 'Email already verified. Your request is pending approval.',
        alreadyVerified: true,
      });
    }

    // Check if token expired
    const expiresAt = new Date(accessRequest.expires_at);
    if (expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Verification token has expired. Please request access again.' },
        { status: 400 }
      );
    }

    // Mark as verified
    const verifiedAt = new Date();
    await sql`
      UPDATE alpha_access_requests
      SET verified = true, verified_at = ${verifiedAt}
      WHERE token = ${token}
    `;

    // Send notification email to admin
    const adminEmail = process.env.ADMIN_EMAIL || process.env.RESEND_FROM_EMAIL;

    if (adminEmail) {
      // Pre-render React email to HTML to avoid SDK-side rendering issues
      const { renderToStaticMarkup } = await import('react-dom/server');
      const notificationHtml = renderToStaticMarkup(
        AlphaAccessNotificationEmail({
          email: accessRequest.email,
          verifiedAt: verifiedAt.toISOString(),
        })
      );

      try {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'noreply@resume256.com',
          to: adminEmail,
          subject: `New Alpha Access Request: ${accessRequest.email}`,
          html: notificationHtml,
          replyTo: accessRequest.email,
        });
      } catch (emailError) {
        // Log but don't fail the verification if notification fails
        console.error('Failed to send admin notification:', emailError);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Email verified successfully! Your request is now pending approval.',
    });
  } catch (error) {
    console.error('Error verifying alpha access token:', error);
    return NextResponse.json(
      { error: 'Failed to verify token. Please try again later.' },
      { status: 500 }
    );
  }
}

