import { ResumeContent, ResumeTheme } from '../types';
import { DemoPersona } from './types';
import { DEMO_PERSONAS, TEMPLATE_PERSONA_MAP } from './registry';

/**
 * Get the best-fit persona for a given template
 */
export function getPersonaForTemplate(theme: ResumeTheme): DemoPersona {
  return TEMPLATE_PERSONA_MAP[theme] || 'software-engineer';
}

/**
 * Get the ResumeContent for a specific persona
 */
export function getPersonaContent(persona: DemoPersona): ResumeContent {
  return DEMO_PERSONAS[persona];
}

/**
 * Get the ResumeContent for a template (using its best-fit persona)
 */
export function getDemoContentForTemplate(theme: ResumeTheme): ResumeContent {
  const persona = getPersonaForTemplate(theme);
  return getPersonaContent(persona);
}

/**
 * Get list of all available personas
 */
export function getAllPersonas(): DemoPersona[] {
  return Object.keys(DEMO_PERSONAS) as DemoPersona[];
}

/**
 * Get display name for a persona
 */
export function getPersonaDisplayName(persona: DemoPersona): string {
  const names: Record<DemoPersona, string> = {
    'software-engineer': 'Software Engineer',
    'product-manager': 'Product Manager',
    'ux-designer': 'UX Designer',
    'consultant': 'Management Consultant',
    'marketing-director': 'Marketing Director',
    'executive': 'Executive',
  };
  return names[persona];
}
