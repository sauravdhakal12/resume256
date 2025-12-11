import { ResumeContent, ResumeTheme } from '../types';
import { DemoPersona } from './types';
import {
  softwareEngineerContent,
  productManagerContent,
  uxDesignerContent,
  consultantContent,
  marketingDirectorContent,
  executiveContent,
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
  'leadership': 'executive',
  'metrics': 'product-manager',
  
  // Minimal/Compact - Product Manager (versatile)
  'minimal': 'product-manager',
  'compact': 'product-manager',
  
  // Academic - Consultant (structured approach)
  'academic': 'consultant',
};
