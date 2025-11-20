import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import FeedbackNotificationEmail from '@/components/email/FeedbackNotificationEmail';
import { stackServerApp } from '@/stack';
import { feedbackRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';

const resend = new Resend(process.env.RESEND_API_KEY);

// POST /api/feedback - Submit user feedback
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const user = await stackServerApp.getUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Rate limiting: 5 feedback submissions per hour per user
    const identifier = getClientIdentifier(request, user.id);
    const rateLimitResult = await feedbackRateLimit.limit(identifier);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded',
          details: formatRateLimitError(rateLimitResult.reset)
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
          }
        }
      );
    }

    const body = await request.json();
    const { scope, templateName, category, subject, message } = body;

    // Validate required fields
    if (!scope || !category || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate scope
    if (scope !== 'template' && scope !== 'general') {
      return NextResponse.json(
        { error: 'Invalid scope. Must be "template" or "general"' },
        { status: 400 }
      );
    }

    // If scope is template, templateName is required
    if (scope === 'template' && !templateName) {
      return NextResponse.json(
        { error: 'Template name is required for template-specific feedback' },
        { status: 400 }
      );
    }

    // Validate category
    const validCategories = ['UI', 'UX', 'Performance', 'Security', 'Other'];
    if (!validCategories.includes(category)) {
      return NextResponse.json(
        { error: `Invalid category. Must be one of: ${validCategories.join(', ')}` },
        { status: 400 }
      );
    }

    // Get user email
    const userEmail = user.primaryEmail || 'unknown@example.com';

    // Get additional context
    const url = body.url || request.headers.get('referer') || 'Not provided';
    const userAgent = request.headers.get('user-agent') || 'Not provided';
    const timestamp = new Date().toISOString();

    // Get admin email
    const adminEmail = process.env.ADMIN_EMAIL || process.env.RESEND_FROM_EMAIL;

    if (!adminEmail) {
      console.error('No admin email configured');
      return NextResponse.json(
        { error: 'Email configuration error' },
        { status: 500 }
      );
    }

    // Pre-render React email to HTML
    const { renderToStaticMarkup } = await import('react-dom/server');
    const emailHtml = renderToStaticMarkup(
      FeedbackNotificationEmail({
        userEmail,
        scope,
        templateName,
        category,
        subject,
        message,
        url,
        userAgent,
        timestamp,
      })
    );

    // Send email via Resend
    try {
      const emailResult = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'noreply@resume256.com',
        to: adminEmail,
        subject: `[Feedback - ${category}] ${scope === 'template' ? templateName : 'General'}: ${subject}`,
        html: emailHtml,
        replyTo: userEmail,
      });

      console.log('Feedback email sent successfully:', emailResult);

      return NextResponse.json({
        success: true,
        message: 'Feedback submitted successfully',
      });
    } catch (emailError) {
      console.error('Failed to send feedback email:', emailError);
      if (emailError instanceof Error) {
        console.error('Email error message:', emailError.message);
        console.error('Email error stack:', emailError.stack);
      }

      return NextResponse.json(
        { error: 'Failed to send feedback. Please try again later.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error processing feedback:', error);
    return NextResponse.json(
      { error: 'Failed to process feedback. Please try again later.' },
      { status: 500 }
    );
  }
}

