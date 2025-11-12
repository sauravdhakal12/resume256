import { ResumeTheme, ResumeContent } from './types';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';

type TemplateComponent = React.ComponentType<{
  content: ResumeContent;
  colorScheme?: string;
}>;

/**
 * Registry mapping theme names to their corresponding template components
 */
export const TEMPLATE_REGISTRY: Record<ResumeTheme, TemplateComponent> = {
  professional: ProfessionalTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  technical: TechnicalTemplate,
  compact: CompactTemplate,
  cyberpunk: CyberpunkTemplate,
  corporate: CorporateTemplate,
  consulting: ConsultingTemplate,
  academic: AcademicTemplate,
  classicats: ClassicATSTemplate,
  sidebarpro: SidebarProTemplate,
  leadership: LeadershipFocusedTemplate,
  faaangswe: FAANGSWETemplate,
  atsoptimized: ATSOptimizedTemplate,
  hybridats: HybridATSTemplate,
  metrics: MetricsTemplate,
  simpleats: SimpleATSTemplate,
};

/**
 * Array of all available template themes
 * Automatically derived from TEMPLATE_REGISTRY to stay in sync
 */
export const ALL_TEMPLATES = Object.keys(TEMPLATE_REGISTRY) as ResumeTheme[];

/**
 * Get the template component for a given theme
 * Falls back to ProfessionalTemplate if theme not found
 */
export function getTemplateComponent(theme: ResumeTheme): TemplateComponent {
  return TEMPLATE_REGISTRY[theme] || TEMPLATE_REGISTRY.professional;
}

