import React, { Suspense } from 'react';
import { ResumeTheme, ResumeContent } from '@/lib/types';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import { demoResumeContent } from '@/features/resume/data/demo-personas';
import Loading from '@/components/ui/loaders/Loading';

interface TemplatePreviewProps {
  theme: ResumeTheme;
  colorScheme?: string | null;
  animationEnabled?: boolean;
  content?: ResumeContent | null;
}

/**
 * Renders a scaled-down preview of a resume template
 */
export default function TemplatePreview({
  theme,
  colorScheme,
  animationEnabled = true,
  content,
}: TemplatePreviewProps) {
  // Validate that content is a proper ResumeContent object
  // If content is a string (e.g., '[Key Not Found]', '[Decryption Failed]'), use demo content
  const isValidContent = content && typeof content === 'object' && 'contact' in content;
  const contentToRender = isValidContent ? content : demoResumeContent;
  
  // Convert null to undefined for template props
  const colorSchemeValue = colorScheme ?? undefined;

  // Render template using React.createElement to avoid "component created during render" error
  return (
    <div className="w-full h-full overflow-hidden bg-white relative">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center bg-gray-50">
          <Loading size="sm" />
        </div>
      }>
        <div className="origin-top-left" style={{ transform: 'scale(0.35)', width: '286%' }}>
          {React.createElement(getTemplateComponent(theme), {
            content: contentToRender,
            colorScheme: colorSchemeValue,
            animationEnabled,
          })}
        </div>
      </Suspense>
    </div>
  );
}

