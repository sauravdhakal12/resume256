/**
 * Color schemes organized by template
 * This module exports all available color schemes for resume templates
 */

import { ColorScheme } from './types';

// Shared schemes (with template-specific variants)
import { navyProfessional, navyExecutive } from './shared/navy';
import { emeraldProfessional, emeraldExecutive } from './shared/emerald';
import { rubyProfessional, rubyExecutive } from './shared/ruby';
import { slateProfessional, slateExecutive } from './shared/slate';

// Professional template schemes
import { teal } from './professional/teal';

// Executive template schemes
import { amber } from './executive/amber';
import { violet } from './executive/violet';

// Modern template schemes
import { ocean } from './modern/ocean';
import { sunset } from './modern/sunset';
import { forest } from './modern/forest';
import { purple } from './modern/purple';

// Consulting template schemes
import { charcoal } from './consulting/charcoal';
import { navy } from './consulting/navy';
import { forest as consultingForest } from './consulting/forest';
import { burgundy } from './consulting/burgundy';
import { steel } from './consulting/steel';

// Corporate template schemes
import { charcoal as corporateCharcoal } from './corporate/charcoal';
import { navy as corporateNavy } from './corporate/navy';
import { forest as corporateForest } from './corporate/forest';
import { burgundy as corporateBurgundy } from './corporate/burgundy';
import { steel as corporateSteel } from './corporate/steel';

// Sidebar Pro template schemes
import { slate as sidebarProSlate } from './sidebar-pro/slate';
import { indigo } from './sidebar-pro/indigo';
import { emerald as sidebarProEmerald } from './sidebar-pro/emerald';
import { crimson } from './sidebar-pro/crimson';
import { violet as sidebarProViolet } from './sidebar-pro/violet';

// Creative template schemes
import { vibrant } from './creative/vibrant';
import { ocean as creativeOcean } from './creative/ocean';
import { sunset as creativeSunset } from './creative/sunset';
import { forest as creativeForest } from './creative/forest';
import { berry } from './creative/berry';

// Metrics template schemes
import { slate as metricsSlate } from './metrics/slate';
import { blue as metricsBlue } from './metrics/blue';
import { emerald as metricsEmerald } from './metrics/emerald';
import { amber as metricsAmber } from './metrics/amber';
import { purple as metricsPurple } from './metrics/purple';

// Hybrid ATS template schemes
import { navy as hybridatsNavy } from './hybridats/navy';
import { charcoal as hybridatsCharcoal } from './hybridats/charcoal';
import { forest as hybridatsForest } from './hybridats/forest';
import { burgundy as hybridatsBurgundy } from './hybridats/burgundy';
import { teal as hybridatsTeal } from './hybridats/teal';

// Academic template schemes
import { navy as academicNavy } from './academic/navy';
import { burgundy as academicBurgundy } from './academic/burgundy';
import { forest as academicForest } from './academic/forest';
import { slate as academicSlate } from './academic/slate';
import { brown } from './academic/brown';

// Technical template schemes
import { matrix } from './technical/matrix';
import { cyberpunk } from './technical/cyberpunk';
import { hacker } from './technical/hacker';
import { ocean as technicalOcean } from './technical/ocean';
import { fire } from './technical/fire';

// Cyberpunk template schemes
import { neonPink } from './cyberpunk/neon-pink';
import { neonBlue } from './cyberpunk/neon-blue';
import { neonGreen } from './cyberpunk/neon-green';
import { synthwave } from './cyberpunk/synthwave';
import { vaporwave } from './cyberpunk/vaporwave';

// Impact template schemes
import { IMPACT_COLOR_SCHEMES } from './impact';
export { IMPACT_COLOR_SCHEMES };

/**
 * Professional template color schemes
 */
export const PROFESSIONAL_COLOR_SCHEMES: ColorScheme[] = [
  teal,
  navyProfessional,
  emeraldProfessional,
  rubyProfessional,
  slateProfessional,
];

/**
 * Executive template color schemes
 */
export const EXECUTIVE_COLOR_SCHEMES: ColorScheme[] = [
  amber,
  navyExecutive,
  emeraldExecutive,
  rubyExecutive,
  slateExecutive,
  violet,
];

/**
 * Modern template color schemes
 */
export const MODERN_COLOR_SCHEMES: ColorScheme[] = [
  ocean,
  sunset,
  forest,
  purple,
];

/**
 * Consulting template color schemes
 */
export const CONSULTING_COLOR_SCHEMES: ColorScheme[] = [
  charcoal,
  navy,
  consultingForest,
  burgundy,
  steel,
];

/**
 * Corporate template color schemes
 */
export const CORPORATE_COLOR_SCHEMES: ColorScheme[] = [
  corporateCharcoal,
  corporateNavy,
  corporateForest,
  corporateBurgundy,
  corporateSteel,
];

/**
 * Sidebar Pro template color schemes
 */
export const SIDEBAR_PRO_COLOR_SCHEMES: ColorScheme[] = [
  sidebarProSlate,
  indigo,
  sidebarProEmerald,
  crimson,
  sidebarProViolet,
];

/**
 * Creative template color schemes
 */
export const CREATIVE_COLOR_SCHEMES: ColorScheme[] = [
  vibrant,
  creativeOcean,
  creativeSunset,
  creativeForest,
  berry,
];

/**
 * Metrics template color schemes
 */
export const METRICS_COLOR_SCHEMES: ColorScheme[] = [
  metricsSlate,
  metricsBlue,
  metricsEmerald,
  metricsAmber,
  metricsPurple,
];

/**
 * Hybrid ATS template color schemes
 */
export const HYBRIDATS_COLOR_SCHEMES: ColorScheme[] = [
  hybridatsNavy,
  hybridatsCharcoal,
  hybridatsForest,
  hybridatsBurgundy,
  hybridatsTeal,
];

/**
 * Academic template color schemes
 */
export const ACADEMIC_COLOR_SCHEMES: ColorScheme[] = [
  academicNavy,
  academicBurgundy,
  academicForest,
  academicSlate,
  brown,
];

/**
 * Technical template color schemes
 */
export const TECHNICAL_COLOR_SCHEMES: ColorScheme[] = [
  matrix,
  cyberpunk,
  hacker,
  technicalOcean,
  fire,
];

/**
 * Cyberpunk template color schemes
 */
export const CYBERPUNK_COLOR_SCHEMES: ColorScheme[] = [
  neonPink,
  neonBlue,
  neonGreen,
  synthwave,
  vaporwave,
];

// Re-export types
export type { ColorScheme } from './types';

