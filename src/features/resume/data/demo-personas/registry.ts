import { ResumeContent, ResumeTheme } from '@/lib/types';
import { DemoPersona } from './types';
import {
  softwareEngineerContent,
  productManagerContent,
  uxDesignerContent,
  consultantContent,
  marketingDirectorContent,
  executiveContent,
  healthcareProfessionalContent,
} from './personas';

/**
 * All available demo personas
 */
export const DEMO_PERSONAS: Record<DemoPersona, ResumeContent> = {
  'software-engineer': softwareEngineerContent,
  'product-manager': productManagerContent,
  'ux-designer': uxDesignerContent,
  'consultant': consultantContent,
  'marketing-director': marketingDirectorContent,
  'executive': executiveContent,
  'healthcare-professional': healthcareProfessionalContent,
};

/**
 * Map each template to its most relevant demo persona
 */
export const TEMPLATE_PERSONA_MAP: Record<ResumeTheme, DemoPersona> = {
  // ATS-optimized templates - Software Engineer
  'faaangswe': 'software-engineer',
  'atsoptimized': 'software-engineer',
  'hybridats': 'software-engineer',
  'simpleats': 'software-engineer',
  'classicats': 'software-engineer',
  'technical': 'software-engineer',

  // Creative/Design templates - UX Designer
  'creative': 'ux-designer',
  'modern': 'ux-designer',
  'sidebarpro': 'ux-designer',
  'cyberpunk': 'ux-designer',

  // Business/Corporate templates - Consultant & Marketing
  'consulting': 'consultant',
  'corporate': 'marketing-director',
  'professional': 'marketing-director',

  // Leadership/Executive templates - Executive & PM
  'executive': 'executive',
  'impact': 'executive',
  'leadership': 'executive',
  'metrics': 'product-manager',

  // Minimal/Compact - Product Manager (versatile)
  'minimal': 'product-manager',
  'compact': 'product-manager',

  // Academic - Consultant (structured approach)
  'academic': 'consultant',
};

/**
 * Map each template to ALL suitable personas (for random selection)
 * Each template can work well with multiple persona types
 */
export const TEMPLATE_SUITABLE_PERSONAS: Record<ResumeTheme, DemoPersona[]> = {
  // ATS-optimized templates - Technical professionals
  'faaangswe': ['software-engineer', 'product-manager'],
  'atsoptimized': ['software-engineer', 'product-manager', 'consultant', 'healthcare-professional'],
  'hybridats': ['software-engineer', 'product-manager', 'consultant'],
  'simpleats': ['software-engineer', 'product-manager', 'consultant', 'healthcare-professional'],
  'classicats': ['software-engineer', 'product-manager', 'consultant', 'healthcare-professional'],
  'technical': ['software-engineer', 'ux-designer'],

  // Creative/Design templates - Creative professionals
  'creative': ['ux-designer', 'marketing-director'],
  'modern': ['ux-designer', 'marketing-director', 'product-manager'],
  'sidebarpro': ['ux-designer', 'consultant', 'healthcare-professional'],
  'cyberpunk': ['ux-designer', 'software-engineer'],

  // Business/Corporate templates - Business professionals
  'consulting': ['consultant', 'executive', 'healthcare-professional'],
  'corporate': ['marketing-director', 'executive', 'consultant', 'healthcare-professional'],
  'professional': ['marketing-director', 'executive', 'consultant', 'healthcare-professional'],

  // Leadership/Executive templates - Leaders
  'executive': ['executive', 'healthcare-professional', 'marketing-director'],
  'impact': ['executive', 'product-manager', 'marketing-director'],
  'leadership': ['executive', 'healthcare-professional', 'marketing-director', 'consultant'],
  'metrics': ['product-manager', 'software-engineer', 'marketing-director'],

  // Minimal/Compact - Versatile
  'minimal': ['product-manager', 'software-engineer', 'consultant', 'healthcare-professional'],
  'compact': ['product-manager', 'software-engineer', 'consultant'],

  // Academic - Structured professionals
  'academic': ['consultant', 'healthcare-professional', 'software-engineer'],
};
