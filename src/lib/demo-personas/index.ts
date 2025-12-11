/**
 * Demo Personas System
 * 
 * Provides profession-specific demo content for resume templates.
 * Each persona is tailored to showcase templates most relevant to that profession.
 * 
 * Structure:
 * - types.ts: Type definitions
 * - personas/: Individual persona content files
 * - registry.ts: Persona registry and template mappings
 * - helpers.ts: Utility functions for working with personas
 */

// Types
export type { DemoPersona } from './types';

// Registry
export { DEMO_PERSONAS, TEMPLATE_PERSONA_MAP, TEMPLATE_SUITABLE_PERSONAS } from './registry';

// Helper functions
export {
  getPersonaForTemplate,
  getRandomPersonaForTemplate,
  getPersonaContent,
  getDemoContentForTemplate,
  getRandomDemoContentForTemplate,
  getAllPersonas,
  getPersonaDisplayName,
} from './helpers';

// Individual persona content (for direct access if needed)
export {
  softwareEngineerContent,
  productManagerContent,
  uxDesignerContent,
  consultantContent,
  marketingDirectorContent,
  executiveContent,
  healthcareProfessionalContent,
} from './personas';

// Default export for backward compatibility
import { softwareEngineerContent } from './personas';
export const demoResumeContent = softwareEngineerContent;
