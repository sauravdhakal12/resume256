import { ResumeTheme, ResumeContent } from './types';
import { lazy, ComponentType } from 'react';

type TemplateComponent = ComponentType<{
  content: ResumeContent;
  colorScheme?: string;
}>;

/**
 * Lazy-loaded template components for code splitting
 * Each template is loaded on-demand to reduce initial bundle size
 */
const templates = {
  professional: lazy(() => import('@/components/resume-templates/ProfessionalTemplate')),
  modern: lazy(() => import('@/components/resume-templates/ModernTemplate')),
  minimal: lazy(() => import('@/components/resume-templates/MinimalTemplate')),
  creative: lazy(() => import('@/components/resume-templates/CreativeTemplate')),
  executive: lazy(() => import('@/components/resume-templates/ExecutiveTemplate')),
  technical: lazy(() => import('@/components/resume-templates/TechnicalTemplate')),
  compact: lazy(() => import('@/components/resume-templates/CompactTemplate')),
  cyberpunk: lazy(() => import('@/components/resume-templates/CyberpunkTemplate')),
  corporate: lazy(() => import('@/components/resume-templates/CorporateTemplate')),
  consulting: lazy(() => import('@/components/resume-templates/ConsultingTemplate')),
  academic: lazy(() => import('@/components/resume-templates/AcademicTemplate')),
  classicats: lazy(() => import('@/components/resume-templates/ClassicATSTemplate')),
  sidebarpro: lazy(() => import('@/components/resume-templates/SidebarProTemplate')),
  leadership: lazy(() => import('@/components/resume-templates/LeadershipFocusedTemplate')),
  faaangswe: lazy(() => import('@/components/resume-templates/FAANGSWETemplate')),
  atsoptimized: lazy(() => import('@/components/resume-templates/ATSOptimizedTemplate')),
  hybridats: lazy(() => import('@/components/resume-templates/HybridATSTemplate')),
  metrics: lazy(() => import('@/components/resume-templates/MetricsTemplate')),
  simpleats: lazy(() => import('@/components/resume-templates/SimpleATSTemplate')),
} as const;

/**
 * Registry mapping theme names to their corresponding lazy-loaded template components
 */
export const TEMPLATE_REGISTRY: Record<ResumeTheme, TemplateComponent> = templates;

/**
 * Array of all available template themes
 * Automatically derived from TEMPLATE_REGISTRY to stay in sync
 */
export const ALL_TEMPLATES = Object.keys(TEMPLATE_REGISTRY) as ResumeTheme[];

/**
 * Get the lazy-loaded template component for a given theme
 * Falls back to ProfessionalTemplate if theme not found
 */
export function getTemplateComponent(theme: ResumeTheme): TemplateComponent {
  return templates[theme] || templates.professional;
}

