import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { parseResumePDF } from '@/lib/pdf-parser';

export async function POST(request: NextRequest) {
  try {
    console.log('📤 Import request received');

    // Check authentication
    const session = await auth();
    if (!session?.user) {
      console.log('❌ Unauthorized access attempt');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.log('✅ User authenticated:', session.user.email);

    // Get the uploaded file
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      console.log('❌ No file provided');
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    console.log('📄 File received:', file.name, `(${file.size} bytes)`);

    // Check file type
    if (file.type !== 'application/pdf') {
      console.log('❌ Invalid file type:', file.type);
      return NextResponse.json({ error: 'Only PDF files are supported' }, { status: 400 });
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.log('❌ File too large:', file.size);
      return NextResponse.json({ error: 'File size must be less than 5MB' }, { status: 400 });
    }

    // Convert file to buffer
    console.log('🔄 Converting file to buffer...');
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    console.log('✅ Buffer created:', buffer.length, 'bytes');

    // Parse the PDF
    console.log('🔍 Parsing PDF...');
    const { content, rawText } = await parseResumePDF(buffer);
    console.log('✅ PDF parsed successfully');
    console.log('📊 Extracted text length:', rawText.length);
    console.log('📋 Contact name:', content.contact.name);
    console.log('💼 Experience entries:', content.experience.length);
    console.log('🎓 Education entries:', content.education.length);

    return NextResponse.json({
      success: true,
      content,
      rawText,
      message: 'Resume parsed successfully',
    });
  } catch (error) {
    console.error('❌ Error parsing resume:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    });
    return NextResponse.json(
      {
        error: 'Failed to parse resume. Please try again or enter data manually.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

