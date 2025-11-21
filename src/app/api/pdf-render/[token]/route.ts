import { NextRequest, NextResponse } from 'next/server';
import { ResumeDatabase } from '@/lib/db/client';
import { decryptResume, importKeyFromBase64 } from '@/lib/crypto/encryption';
import { pdfRenderApiRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// GET /api/pdf-render/[token]?key=xxx - Fetch and decrypt resume for PDF rendering
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    // RATE LIMITING: 50 requests per hour per IP
    const identifier = getClientIdentifier(request);
    const rateLimitResult = await pdfRenderApiRateLimit.limit(identifier);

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

    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');

    // Try to get resume by private token first, then by share link token
    let resume = await ResumeDatabase.getResumeByToken(token);

    if (!resume) {
      // Try to get by share link token
      resume = await ResumeDatabase.getResumeByShareToken(token);
    }

    if (!resume || resume.is_archived) {
      return NextResponse.json(
        { error: 'Resume not found' },
        { status: 404 }
      );
    }

    // All resumes are encrypted - decrypt the content
    if (!resume.title_iv || !resume.content_iv) {
      return NextResponse.json(
        { error: 'Invalid resume: missing encryption data' },
        { status: 400 }
      );
    }

    if (!key) {
      return NextResponse.json(
        { error: 'Encryption key required' },
        { status: 400 }
      );
    }

    try {
      // URL decode the key to handle special characters like + and /
      const decodedKey = decodeURIComponent(key);
      const cryptoKey = await importKeyFromBase64(decodedKey);

      // Decrypt both title and content
      const encryptedTitle = {
        ciphertext: resume.title,
        iv: resume.title_iv,
      };
      const encryptedContent = {
        ciphertext: typeof resume.content === 'string' ? resume.content : JSON.stringify(resume.content),
        iv: resume.content_iv,
      };

      const decrypted = await decryptResume(encryptedTitle, encryptedContent, cryptoKey);

      // Return decrypted data along with theme and color scheme
      return NextResponse.json({
        content: decrypted.content,
        theme: resume.theme || 'professional',
        colorScheme: resume.color_scheme,
      });
    } catch (error) {
      console.error('Error decrypting resume:', error);
      return NextResponse.json(
        { error: 'Failed to decrypt resume' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error fetching resume for PDF render', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to fetch resume' },
      { status: 500 }
    );
  }
}

