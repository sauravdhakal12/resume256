import { NextRequest, NextResponse } from 'next/server';
import { ResumeDatabase } from '@/lib/db/client';
import { auth } from '@/auth';

// GET /api/public/resume/[token] - Get resume by private token (public access)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const isPreview = searchParams.get('preview') === 'true';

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

    // Encrypted resumes can be viewed publicly only if they are shareable
    if (resume.is_encrypted) {
      // Shareable encrypted resumes can be viewed by anyone (key is in URL fragment)
      if (resume.is_shareable) {
        // Allow public access for shareable encrypted resumes
        return NextResponse.json(resume);
      }

      // Non-shareable encrypted resumes can only be viewed in preview mode when authenticated
      if (!isPreview) {
        return NextResponse.json(
          { error: 'This resume is encrypted and cannot be viewed publicly' },
          { status: 403 }
        );
      }

      // Verify user is authenticated for preview
      const session = await auth();
      if (!session?.user) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        );
      }
    }

    // If not public, check if user is authenticated (for preview)
    if (!resume.is_public) {
      if (!isPreview) {
        return NextResponse.json(
          { error: 'Resume not found' },
          { status: 404 }
        );
      }

      // Verify user is authenticated for preview
      const session = await auth();
      if (!session?.user) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        );
      }
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Error fetching resume:', error);
    return NextResponse.json(
      { error: 'Failed to fetch resume' },
      { status: 500 }
    );
  }
}

