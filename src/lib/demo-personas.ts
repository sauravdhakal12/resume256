/**
 * Demo Personas System
 * 
 * This file re-exports from the modular demo-personas folder for backward compatibility.
 * See src/lib/demo-personas/ for the organized structure.
 */

// Re-export everything from the modular structure
export {
  // Types
  type DemoPersona,
  
  // Registry
  DEMO_PERSONAS,
  TEMPLATE_PERSONA_MAP,
  
  // Helper functions
  getPersonaForTemplate,
  getPersonaContent,
  getDemoContentForTemplate,
  getAllPersonas,
  getPersonaDisplayName,
  
  // Individual persona content
  softwareEngineerContent,
  productManagerContent,
  uxDesignerContent,
  consultantContent,
  marketingDirectorContent,
  executiveContent,
  
  // Default export for backward compatibility
  demoResumeContent,
} from './demo-personas/index';
