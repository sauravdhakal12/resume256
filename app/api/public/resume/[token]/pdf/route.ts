import { NextRequest, NextResponse } from 'next/server';
import { ResumeDatabase } from '@/lib/db/client';
import puppeteer from 'puppeteer';

// GET /api/public/resume/[token]/pdf - Generate and download PDF (public access)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');

    const resume = await ResumeDatabase.getResumeByToken(token);

    if (!resume || resume.is_archived) {
      return NextResponse.json(
        { error: 'Resume not found' },
        { status: 404 }
      );
    }

    // Build the URL to the pdf-render page
    // For local development, always use localhost:3000
    const host = request.headers.get('host') || 'localhost:3000';
    const renderUrl = `http://${host}/pdf-render/${token}${key ? `?key=${encodeURIComponent(key)}` : ''}`;

    console.log('🔍 Generating PDF from:', renderUrl);
    console.log('📋 Resume title:', resume.title);
    console.log('🔐 Has encryption key:', !!key);

    // Launch Puppeteer and generate PDF
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-web-security',
      ],
    });

    const page = await browser.newPage();

    // Ensure we use screen styles, not print CSS (which may force pagination)
    await page.emulateMediaType('screen');

    // Log console messages from the page
    page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', (error) => console.error('PAGE ERROR:', error));

    const response = await page.goto(renderUrl, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });

    console.log('📄 Page response status:', response?.status());

    if (!response || response.status() !== 200) {
      await browser.close();
      throw new Error(`Failed to load page: ${response?.status()}`);
    }

    // Wait for the resume container to be present and fonts/styles to load
    await page.waitForSelector('#resume-content', { timeout: 10000 }).catch(() => {});
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get the exact dimensions of the resume content (single long page)
    const dimensions = await page.evaluate(() => {
      const container = document.getElementById('resume-content');
      if (!container) {
        return { width: 794, height: 1123 }; // fallback to A4 dimensions
      }
      return {
        width: container.scrollWidth,
        height: container.scrollHeight,
      };
    });

    console.log('📐 Content dimensions (pixels):', dimensions);

    // Generate PDF with exact content dimensions (single page)
    const pdfBuffer = await page.pdf({
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await browser.close();

    console.log('✅ PDF generated successfully');

    // Create a Blob for NextResponse body (ensure ArrayBuffer, not SharedArrayBuffer)
    const uint8 = new Uint8Array(pdfBuffer.length);
    uint8.set(pdfBuffer);
    const arrayBuffer: ArrayBuffer = uint8.buffer;
    const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });

    // Return PDF as response
    return new NextResponse(pdfBlob, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${resume.title || 'resume'}.pdf"`,
      },
    });
  } catch (error) {
    console.error('❌ Error generating PDF:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return NextResponse.json(
      {
        error: 'Failed to generate PDF',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

