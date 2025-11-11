import React from 'react';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import { getTemplateComponent } from '@/lib/template-registry';
import { demoResumeContent } from '@/lib/demo-resumes';

interface TemplatePreviewProps {
  theme: ResumeTheme;
  colorScheme?: string | null;
  content?: ResumeContent | null;
}

/**
 * Renders a scaled-down preview of a resume template
 */
export default function TemplatePreview({
  theme,
  colorScheme,
  content,
}: TemplatePreviewProps) {
  // Validate that content is a proper ResumeContent object
  // If content is a string (e.g., '[Key Not Found]', '[Decryption Failed]'), use demo content
  const isValidContent = content && typeof content === 'object' && 'contact' in content;
  const contentToRender = isValidContent ? content : demoResumeContent;
  
  // Convert null to undefined for template props
  const colorSchemeValue = colorScheme ?? undefined;

  // Get the template component from registry
  const TemplateComponent = getTemplateComponent(theme);

  return (
    <div className="w-full h-full overflow-hidden bg-white relative">
      <div className="origin-top-left" style={{ transform: 'scale(0.35)', width: '286%' }}>
        <TemplateComponent content={contentToRender} colorScheme={colorSchemeValue} />
      </div>
    </div>
  );
}

