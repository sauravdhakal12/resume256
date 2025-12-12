import { NextRequest, NextResponse } from 'next/server';
import { ResumeDatabase } from '@/lib/db/client';
import { pdfRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Sanitize filename for safe download
 * Removes invalid characters and limits length
 */
function sanitizeFilename(name: string): string {
  return name
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '') // Remove invalid characters
    .replace(/\s+/g, '_') // Replace spaces with underscores
    .substring(0, 200) // Limit length
    .trim() || 'resume'; // Fallback if empty
}

// GET /api/public/resume/[token]/pdf - Generate and download PDF (public access)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    // RATE LIMITING: 5 requests per minute per IP (PDF generation is expensive!)
    const identifier = getClientIdentifier(request);
    const rateLimitResult = await pdfRateLimit.limit(identifier);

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

    // Build the URL to the pdf-render page
    const host = request.headers.get('host') || 'localhost:3000';
    const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
    const renderUrl = `${proto}://${host}/pdf-render/${token}${key ? `?key=${encodeURIComponent(key)}` : ''}`;

    // SECURITY: Do not log renderUrl as it may contain encryption key in query parameter
    // SECURITY: Do not log resume title as it may be encrypted or contain sensitive data
    // SECURITY: Do not log key presence as it reveals encryption status

    // Launch Puppeteer and generate PDF
    // Use chromium binary for serverless environments (Vercel)
    const isProduction = process.env.VERCEL_ENV === 'production';

    let browser: import('puppeteer').Browser;
    if (isProduction) {
      // In production (Vercel), use puppeteer-core with chromium
      const puppeteerCore = (await import('puppeteer-core')).default;
      const chromium = (await import('@sparticuz/chromium')).default;

      browser = await puppeteerCore.launch({
        args: chromium.args,
        executablePath: await chromium.executablePath(),
        headless: 'shell',
      });
    } else {
      // In development, use regular puppeteer with bundled Chrome
      const puppeteer = (await import('puppeteer')).default;
      browser = await puppeteer.launch({
        headless: true,
      });
    }

    const page = await browser.newPage();

    // Set headers including Vercel protection bypass
    const headers: Record<string, string> = {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br',
    };

    // Add Vercel protection bypass header if secret is configured
    const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
    if (bypassSecret) {
      headers['x-vercel-protection-bypass'] = bypassSecret;
    }

    await page.setExtraHTTPHeaders(headers);

    // Use a fixed viewport roughly equal to A4 width at 96dpi
    await page.setViewport({ width: 794, height: 1200, deviceScaleFactor: 2 });

    // Ensure we use screen styles, not print CSS (which may force pagination)
    await page.emulateMediaType('screen');

    // SECURITY: Disabled page logging to prevent sensitive data leakage
    // page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
    // page.on('pageerror', (error) => console.error('PAGE ERROR:', error));

    const response = await page.goto(renderUrl, {
      waitUntil: 'networkidle0',
      timeout: 45000,
    });

    // SECURITY: Do not log response status as it may reveal information about encrypted content

    if (!response || response.status() !== 200) {
      await browser.close();
      throw new Error(`Failed to load page: ${response?.status()}`);
    }

    // Wait for the resume container to be present
    await page.waitForSelector('#resume-content', { timeout: 15000 }).catch(() => { });

    // Wait for fonts to be ready and any Tailwind CDN runtime to finish
    try {
      await page.evaluate(() => {
        // Disable animations/transitions and force background printing
        const style = document.createElement('style');
        style.textContent = '*{animation:none!important;transition:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact} [class*="resume-animate-"] { opacity: 1 !important; transform: none !important; }';
        document.head.appendChild(style);

        const container = document.getElementById('resume-content');
        if (container) {
          (container as HTMLElement).style.overflow = 'visible';
          (container as HTMLElement).style.maxHeight = 'none';
          (container as HTMLElement).style.height = 'auto';
        }
      });

      // Wait for fonts separately
      await page.evaluateHandle('document.fonts.ready');
    } catch { }

    // Give layout a moment to settle
    await new Promise((r) => setTimeout(r, 800));

    // Ensure Tailwind CDN has applied gradient utilities (for Modern theme)
    try {
      await page.waitForFunction(() => {
        const candidates = Array.from(document.querySelectorAll('.bg-gradient-to-r, .bg-gradient-to-br')) as HTMLElement[];
        if (!candidates.length) return true; // no gradients present
        return candidates.some(el => {
          const bg = window.getComputedStyle(el).backgroundImage;
          return !!bg && bg !== 'none';
        });
      }, { timeout: 15000 });
    } catch { }

    // Measure precise content size
    const dimensions = await page.evaluate(() => {
      const container = document.getElementById('resume-content');
      if (!container) {
        return { width: 794, height: 1123 };
      }
      const rect = container.getBoundingClientRect();
      const computed = window.getComputedStyle(container);
      const marginTop = parseFloat(computed.marginTop || '0');
      const marginBottom = parseFloat(computed.marginBottom || '0');
      const width = Math.ceil(rect.width);
      // Include potential margins from children that overflow the container box
      const height = Math.ceil(Math.max(
        container.scrollHeight,
        container.offsetHeight,
        rect.height
      ) + Math.max(marginTop, 0) + Math.max(marginBottom, 0));
      return { width, height };
    });

    // SECURITY: Do not log dimensions as they may reveal content structure
    // console.log('📐 Content dimensions (pixels):', dimensions);

    // Generate PDF with exact content dimensions (single page)
    const pdfBuffer = await page.pdf({
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await browser.close();

    // SECURITY: Do not log PDF generation success as it may reveal timing information

    // Create a Blob for NextResponse body (ensure ArrayBuffer, not SharedArrayBuffer)
    const uint8 = new Uint8Array(pdfBuffer.length);
    uint8.set(pdfBuffer);
    const arrayBuffer: ArrayBuffer = uint8.buffer;
    const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });

    // Sanitize filename for safe download
    const filename = sanitizeFilename(resume.title || 'resume');

    // Return PDF as response
    return new NextResponse(pdfBlob, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}.pdf"`,
      },
    });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object or stack trace
    // Temporarily adding more details for debugging production issue
    console.error('Error generating PDF', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      errorMessage: error instanceof Error ? error.message : 'Unknown error',
      errorStack: error instanceof Error ? error.stack?.split('\n')[0] : undefined,
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      {
        error: 'Failed to generate PDF',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

