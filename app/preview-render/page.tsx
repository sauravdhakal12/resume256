'use client';

import { useEffect, useState } from 'react';
import { ResumeContent } from '@/lib/types';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';

const templates = {
  professional: ProfessionalTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  technical: TechnicalTemplate,
  compact: CompactTemplate,
};

export default function PreviewRenderPage() {
  const [resumeData, setResumeData] = useState<ResumeContent | null>(null);
  const [theme, setTheme] = useState<string>('professional');

  useEffect(() => {
    // Listen for messages from parent window
    const handleMessage = (event: MessageEvent) => {
      // In production, you should validate event.origin for security
      if (event.data.type === 'SET_RESUME') {
        setResumeData(event.data.payload.content);
        setTheme(event.data.payload.theme || 'professional');
      }
    };

    window.addEventListener('message', handleMessage);

    // Notify parent that iframe is ready
    window.parent.postMessage({ type: 'PREVIEW_READY' }, '*');

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  if (!resumeData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading preview...</p>
        </div>
      </div>
    );
  }

  const TemplateComponent = templates[theme as keyof typeof templates] || ProfessionalTemplate;

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="mx-auto" style={{ width: '210mm' }}>
        <TemplateComponent content={resumeData} />
      </div>
    </div>
  );
}

