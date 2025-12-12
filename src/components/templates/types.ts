/**
 * Shared types for resume templates
 */

import { ResumeContent } from '@/lib/types';

/**
 * Common props for all resume templates
 */
export interface TemplateProps {
  /** The resume content to render */
  content: ResumeContent;
  /** Color scheme ID for templates that support color customization */
  colorScheme?: string | null;
  /** Whether animations are enabled for this template (default: true) */
  animationEnabled?: boolean;
}
