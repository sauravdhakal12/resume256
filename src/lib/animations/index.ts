/**
 * Resume Animation System
 * 
 * Provides modular, toggleable animations for resume templates.
 * Animations are designed to be subtle and professional.
 * 
 * Usage:
 * 1. Wrap your template with AnimationProvider from animation-context.tsx
 * 2. Use useAnimation() hook to get animation props
 * 3. Apply animation classes and styles to elements
 */

// Import animation styles
import './base.css';
import './photo-border.css';

/**
 * Animation preset types for future expansion
 * Currently only 'none' and 'subtle' are supported
 */
export type AnimationPreset = 'none' | 'subtle';

/**
 * Default animation settings
 */
export const DEFAULT_ANIMATION_ENABLED = true;

/**
 * Staggered animation delays for sections
 * Used by AnimationProvider to apply consistent delays
 */
export const SECTION_DELAYS = {
  header: 0,
  summary: 0.1,
  skills: 0.2,
  experience: 0.3,
  education: 0.4,
  projects: 0.5,
  certifications: 0.6,
} as const;
