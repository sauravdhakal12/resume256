import { ResumeTheme, ResumeContent } from './types';
import { lazy, ComponentType } from 'react';

type TemplateComponent = ComponentType<{
  content: ResumeContent;
  colorScheme?: string;
  animationEnabled?: boolean;
}>;

/**
 * Lazy-loaded template components for code splitting
 * Each template is loaded on-demand to reduce initial bundle size
 */
const templates = {
  professional: lazy(() => import('@/components/resume/templates/definitions/ProfessionalTemplate')),
  modern: lazy(() => import('@/components/resume/templates/definitions/ModernTemplate')),
  minimal: lazy(() => import('@/components/resume/templates/definitions/MinimalTemplate')),
  creative: lazy(() => import('@/components/resume/templates/definitions/CreativeTemplate')),
  executive: lazy(() => import('@/components/resume/templates/definitions/ExecutiveTemplate')),
  technical: lazy(() => import('@/components/resume/templates/definitions/TechnicalTemplate')),
  compact: lazy(() => import('@/components/resume/templates/definitions/CompactTemplate')),
  cyberpunk: lazy(() => import('@/components/resume/templates/definitions/CyberpunkTemplate')),
  corporate: lazy(() => import('@/components/resume/templates/definitions/CorporateTemplate')),
  consulting: lazy(() => import('@/components/resume/templates/definitions/ConsultingTemplate')),
  academic: lazy(() => import('@/components/resume/templates/definitions/AcademicTemplate')),
  classicats: lazy(() => import('@/components/resume/templates/definitions/ClassicATSTemplate')),
  sidebarpro: lazy(() => import('@/components/resume/templates/definitions/SidebarProTemplate')),
  leadership: lazy(() => import('@/components/resume/templates/definitions/LeadershipFocusedTemplate')),
  faaangswe: lazy(() => import('@/components/resume/templates/definitions/FAANGSWETemplate')),
  atsoptimized: lazy(() => import('@/components/resume/templates/definitions/ATSOptimizedTemplate')),
  hybridats: lazy(() => import('@/components/resume/templates/definitions/HybridATSTemplate')),
  metrics: lazy(() => import('@/components/resume/templates/definitions/MetricsTemplate')),
  simpleats: lazy(() => import('@/components/resume/templates/definitions/SimpleATSTemplate')),
  impact: lazy(() => import('@/components/resume/templates/definitions/ImpactTemplate')),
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

