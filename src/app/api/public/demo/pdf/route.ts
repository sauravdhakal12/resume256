import { NextRequest, NextResponse } from 'next/server';
import { pdfRateLimit, getClientIdentifier, formatRateLimitError } from '@/lib/rate-limit';
import { Feature, isFeatureEnabled, checkFeatureAccess } from '@/lib/config/features';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// GET /api/public/demo/pdf?theme=modern - Generate and download PDF for demo content
// NOTE: This endpoint is controlled by the PDF_DEMO feature flag
export async function GET(request: NextRequest) {
  // FEATURE FLAG: Check if demo PDF generation is enabled
  if (!isFeatureEnabled(Feature.PDF_DEMO)) {
    const check = checkFeatureAccess(Feature.PDF_DEMO);
    return NextResponse.json(
      { error: 'Not Found', message: check.reason },
      { status: 404 }
    );
  }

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

    const { searchParams } = new URL(request.url);
    const theme = searchParams.get('theme') || 'professional';
    const colorScheme = searchParams.get('colorScheme');

    // Build the URL to the demo pdf-render page
    const host = request.headers.get('host') || 'localhost:3000';
    const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
    let renderUrl = `${proto}://${host}/pdf-render/demo?theme=${encodeURIComponent(theme)}`;
    if (colorScheme) {
      renderUrl += `&colorScheme=${encodeURIComponent(colorScheme)}`;
    }

    // Launch Puppeteer and generate PDF
    // Use chromium binary for serverless environments (Vercel)
    const isProduction = process.env.VERCEL_ENV === 'production';

    let browser: import('puppeteer').Browser;
    if (isProduction) {
      // In production (Vercel), use puppeteer-core with chromium
      const puppeteerCore = (await import('puppeteer-core')).default;
      const chromium = (await import('@sparticuz/chromium')).default;

      browser = await puppeteerCore.launch({
        args: [
          ...chromium.args,
          '--disable-gpu',
          '--disable-dev-shm-usage',
          '--disable-setuid-sandbox',
          '--no-sandbox',
          '--single-process',
          '--no-zygote',
        ],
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

    // Set an A4-like viewport and use screen media
    await page.setViewport({ width: 794, height: 1200, deviceScaleFactor: 2 });
    await page.emulateMediaType('screen');

    const response = await page.goto(renderUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    if (!response || response.status() !== 200) {
      // Log more details about the failure
      console.error('Page load failed', {
        url: renderUrl,
        status: response?.status(),
        statusText: response?.statusText(),
        headers: response?.headers(),
        timestamp: new Date().toISOString(),
      });
      await browser.close();
      throw new Error(`Failed to load page: ${response?.status()}`);
    }

    await page.waitForSelector('#resume-content', { timeout: 15000 }).catch(() => { });

    try {
      await page.evaluate(() => {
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

    await new Promise((r) => setTimeout(r, 800));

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
      const height = Math.ceil(Math.max(container.scrollHeight, container.offsetHeight, rect.height) + Math.max(marginTop, 0) + Math.max(marginBottom, 0));
      return { width, height };
    });

    const pdfBuffer = await page.pdf({
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await browser.close();

    const uint8 = new Uint8Array(pdfBuffer.length);
    uint8.set(pdfBuffer);
    const arrayBuffer: ArrayBuffer = uint8.buffer;
    const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });

    return new NextResponse(pdfBlob, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Demo Resume - ${theme}.pdf"`,
      },
    });
  } catch (error) {
    // SECURITY: Log only non-sensitive metadata, not full error object
    // Temporarily adding more details for debugging production issue
    console.error('Error generating demo PDF', {
      errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      errorMessage: error instanceof Error ? error.message : 'Unknown error',
      errorStack: error instanceof Error ? error.stack?.split('\n')[0] : undefined,
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json(
      { error: 'Failed to generate PDF', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
