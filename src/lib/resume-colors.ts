import { ResumeTheme } from './types';
import { getContrast, meetsContrastGuidelines } from 'polished';
import {
  ColorScheme,
  PROFESSIONAL_COLOR_SCHEMES,
  EXECUTIVE_COLOR_SCHEMES,
  MODERN_COLOR_SCHEMES,
  CONSULTING_COLOR_SCHEMES,
  CORPORATE_COLOR_SCHEMES,
  SIDEBAR_PRO_COLOR_SCHEMES,
  CREATIVE_COLOR_SCHEMES,
  METRICS_COLOR_SCHEMES,
  HYBRIDATS_COLOR_SCHEMES,
  ACADEMIC_COLOR_SCHEMES,
  TECHNICAL_COLOR_SCHEMES,
  CYBERPUNK_COLOR_SCHEMES,
  IMPACT_COLOR_SCHEMES
} from './schemes/index';

/**
 * Contrast check result for a specific color pair
 */
export interface ContrastCheck {
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  meetsAA: boolean;
  meetsAALarge: boolean;
  meetsAAA: boolean;
  meetsAAALarge: boolean;
}

/**
 * Validation result for a color scheme
 */
export interface ColorSchemeValidation {
  schemeId: string;
  schemeName: string;
  isValid: boolean;
  checks: ContrastCheck[];
  warnings: string[];
}

// Re-export ColorScheme type for backward compatibility
export type { ColorScheme } from './schemes';

/**
 * Template color configuration
 * Defines which templates support color customization and their available schemes
 */
export interface TemplateColorConfig {
  supportsCustomColors: boolean;
  defaultScheme: string;
  availableSchemes: ColorScheme[];
}

/**
 * Template color configurations
 * Maps each template to its color customization settings
 */
export const TEMPLATE_COLOR_CONFIGS: Record<ResumeTheme, TemplateColorConfig> = {
  executive: {
    supportsCustomColors: true,
    defaultScheme: 'amber',
    availableSchemes: EXECUTIVE_COLOR_SCHEMES,
  },
  professional: {
    supportsCustomColors: true,
    defaultScheme: 'teal',
    availableSchemes: PROFESSIONAL_COLOR_SCHEMES,
  },
  modern: {
    supportsCustomColors: true,
    defaultScheme: 'ocean',
    availableSchemes: MODERN_COLOR_SCHEMES,
  },
  minimal: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  creative: {
    supportsCustomColors: true,
    defaultScheme: 'vibrant',
    availableSchemes: CREATIVE_COLOR_SCHEMES,
  },
  technical: {
    supportsCustomColors: true,
    defaultScheme: 'matrix',
    availableSchemes: TECHNICAL_COLOR_SCHEMES,
  },
  compact: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  cyberpunk: {
    supportsCustomColors: true,
    defaultScheme: 'neon-pink',
    availableSchemes: CYBERPUNK_COLOR_SCHEMES,
  },
  corporate: {
    supportsCustomColors: true,
    defaultScheme: 'charcoal',
    availableSchemes: CORPORATE_COLOR_SCHEMES,
  },
  consulting: {
    supportsCustomColors: true,
    defaultScheme: 'charcoal',
    availableSchemes: CONSULTING_COLOR_SCHEMES,
  },
  academic: {
    supportsCustomColors: true,
    defaultScheme: 'navy',
    availableSchemes: ACADEMIC_COLOR_SCHEMES,
  },
  classicats: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  sidebarpro: {
    supportsCustomColors: true,
    defaultScheme: 'slate',
    availableSchemes: SIDEBAR_PRO_COLOR_SCHEMES,
  },
  leadership: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  faaangswe: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  atsoptimized: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  hybridats: {
    supportsCustomColors: true,
    defaultScheme: 'navy',
    availableSchemes: HYBRIDATS_COLOR_SCHEMES,
  },
  metrics: {
    supportsCustomColors: true,
    defaultScheme: 'slate',
    availableSchemes: METRICS_COLOR_SCHEMES,
  },
  simpleats: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  impact: {
    supportsCustomColors: true,
    defaultScheme: 'electric-blue',
    availableSchemes: IMPACT_COLOR_SCHEMES,
  },
};

/**
 * Get color scheme for a template
 * @param templateTheme - The template theme
 * @param schemeId - The color scheme ID (optional)
 * @returns The color scheme object
 */
export function getColorScheme(
  templateTheme: ResumeTheme,
  schemeId?: string | null
): ColorScheme {
  const config = TEMPLATE_COLOR_CONFIGS[templateTheme];

  if (!config.supportsCustomColors) {
    // Return a default scheme for templates that don't support colors
    return EXECUTIVE_COLOR_SCHEMES[0];
  }

  // Find the requested scheme or use default
  const scheme = config.availableSchemes.find(s => s.id === schemeId)
    || config.availableSchemes.find(s => s.id === config.defaultScheme)
    || config.availableSchemes[0];

  return scheme;
}

/**
 * Check if a template supports color customization
 * @param templateTheme - The template theme
 * @returns True if the template supports color customization
 */
export function supportsColorCustomization(templateTheme: ResumeTheme): boolean {
  return TEMPLATE_COLOR_CONFIGS[templateTheme].supportsCustomColors;
}

/**
 * Get available color schemes for a template
 * @param templateTheme - The template theme
 * @returns Array of available color schemes
 */
export function getAvailableColorSchemes(templateTheme: ResumeTheme): ColorScheme[] {
  return TEMPLATE_COLOR_CONFIGS[templateTheme].availableSchemes;
}

/**
 * Helper function to create a contrast check
 */
function checkContrast(
  label: string,
  foreground: string,
  background: string,
  warnings: string[]
): ContrastCheck {
  const ratio = getContrast(foreground, background);
  const guidelines = meetsContrastGuidelines(foreground, background);

  const check: ContrastCheck = {
    label,
    foreground,
    background,
    ratio,
    meetsAA: guidelines.AA,
    meetsAALarge: guidelines.AALarge,
    meetsAAA: guidelines.AAA,
    meetsAAALarge: guidelines.AAALarge,
  };

  // Add warning if fails WCAG AA (minimum standard)
  if (!guidelines.AA) {
    warnings.push(
      `${label}: ${ratio.toFixed(2)}:1 fails WCAG AA (needs 4.5:1 for normal text)`
    );
  }

  return check;
}

/**
 * Validation for Executive template
 * Uses sidebar with gradient background
 */
function validateExecutiveScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Sidebar text on sidebar background
  checks.push(checkContrast('Sidebar Section Headers', scheme.sectionHeaderText, scheme.sidebarBgFrom, warnings));
  checks.push(checkContrast('White Text on Sidebar', '#ffffff', scheme.sidebarBgFrom, warnings));
  checks.push(checkContrast('Bullets on Sidebar', scheme.bulletColor, scheme.sidebarBgFrom, warnings));

  // Sidebar gradient end checks
  checks.push(checkContrast('White Text on Sidebar (Gradient End)', '#ffffff', scheme.sidebarBgTo, warnings));
  checks.push(checkContrast('Section Headers on Sidebar (Gradient End)', scheme.sectionHeaderText, scheme.sidebarBgTo, warnings));
  checks.push(checkContrast('Primary Lighter on Sidebar', scheme.primaryLighter, scheme.sidebarBgFrom, warnings));
  checks.push(checkContrast('Primary Lighter on Sidebar (Gradient End)', scheme.primaryLighter, scheme.sidebarBgTo, warnings));

  // Badge colors
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  // Main content area (white background)
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));

  return checks;
}

/**
 * Validation for Professional template
 * Single column, no sidebar, uses accent bars and borders
 */
function validateProfessionalScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Primary Color on White (Bullets/Accents)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));

  return checks;
}

/**
 * Validation for Academic template
 * Single column, serif fonts, traditional layout with borders
 */
function validateAcademicScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background
  checks.push(checkContrast('Accent Text on White (Links)', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Primary Color on White (Section Borders)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White (Header Border)', scheme.borderColor, '#ffffff', warnings));

  return checks;
}

/**
 * Validation for Modern template
 * Uses header gradient and colored section borders
 */
function validateModernScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Header gradient with white text
  checks.push(checkContrast('White Text on Header (Gradient Start)', '#ffffff', scheme.sidebarBgFrom, warnings));
  checks.push(checkContrast('White Text on Header (Gradient Middle)', '#ffffff', scheme.primary, warnings));
  checks.push(checkContrast('White Text on Header (Gradient End)', '#ffffff', scheme.sidebarBgTo, warnings));

  // Section borders and accents on white
  checks.push(checkContrast('Primary Color on White (Section Borders)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Light on White (Section Borders)', scheme.primaryLight, '#ffffff', warnings));
  checks.push(checkContrast('Primary Lighter on White (Timeline Borders)', scheme.primaryLighter, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  checks.push(checkContrast('Bullet Color on White', scheme.bulletColor, '#ffffff', warnings));

  // Text colors
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));

  // Badge colors
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for Creative template
 * Uses header gradient and multiple accent colors for different sections
 */
function validateCreativeScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Header gradient with white text
  if (scheme.headerGradientStart && scheme.headerGradientMid && scheme.headerGradientEnd) {
    checks.push(checkContrast('White Text on Header (Gradient Start)', '#ffffff', scheme.headerGradientStart, warnings));
    checks.push(checkContrast('White Text on Header (Gradient Middle)', '#ffffff', scheme.headerGradientMid, warnings));
    checks.push(checkContrast('White Text on Header (Gradient End)', '#ffffff', scheme.headerGradientEnd, warnings));
  }

  // Section-specific accent colors on white
  if (scheme.accent1) {
    checks.push(checkContrast('Accent 1 (Summary) on White', scheme.accent1, '#ffffff', warnings));
  }
  if (scheme.accent1Dark) {
    checks.push(checkContrast('Accent 1 Dark (Summary Headers) on White', scheme.accent1Dark, '#ffffff', warnings));
  }
  if (scheme.accent2) {
    checks.push(checkContrast('Accent 2 (Skills) on White', scheme.accent2, '#ffffff', warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Accent 2 Dark (Skills Headers) on White', scheme.accent2Dark, '#ffffff', warnings));
  }
  if (scheme.accent3) {
    checks.push(checkContrast('Accent 3 (Experience) on White', scheme.accent3, '#ffffff', warnings));
  }
  if (scheme.accent3Dark) {
    checks.push(checkContrast('Accent 3 Dark (Experience Headers) on White', scheme.accent3Dark, '#ffffff', warnings));
  }
  if (scheme.accent4) {
    checks.push(checkContrast('Accent 4 (Projects) on White', scheme.accent4, '#ffffff', warnings));
  }
  if (scheme.accent4Dark) {
    checks.push(checkContrast('Accent 4 Dark (Projects Headers) on White', scheme.accent4Dark, '#ffffff', warnings));
  }

  // Skill badge colors (multiple categories)
  if (scheme.skillBadge1Bg && scheme.skillBadge1Text) {
    checks.push(checkContrast('Skill Badge 1 Text (Technical)', scheme.skillBadge1Text, scheme.skillBadge1Bg, warnings));
  }
  if (scheme.skillBadge2Bg && scheme.skillBadge2Text) {
    checks.push(checkContrast('Skill Badge 2 Text (Languages)', scheme.skillBadge2Text, scheme.skillBadge2Bg, warnings));
  }
  if (scheme.skillBadge3Bg && scheme.skillBadge3Text) {
    checks.push(checkContrast('Skill Badge 3 Text (Frameworks)', scheme.skillBadge3Text, scheme.skillBadge3Bg, warnings));
  }
  if (scheme.skillBadge4Bg && scheme.skillBadge4Text) {
    checks.push(checkContrast('Skill Badge 4 Text (Tools)', scheme.skillBadge4Text, scheme.skillBadge4Bg, warnings));
  }

  // Standard colors
  checks.push(checkContrast('Primary Color on White', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for SidebarPro template
 * Two-column layout with colored header and sidebar
 */
function validateSidebarProScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Header with gradient background and white text
  checks.push(checkContrast('White Text on Header (Gradient Start)', '#ffffff', scheme.sidebarBgFrom, warnings));
  checks.push(checkContrast('White Text on Header (Gradient End)', '#ffffff', scheme.sidebarBgTo, warnings));

  // Sidebar (uses primaryLight as background)
  checks.push(checkContrast('Section Headers on Sidebar', scheme.sectionHeaderText, scheme.primaryLight, warnings));
  checks.push(checkContrast('Border Color on Sidebar', scheme.borderColor, scheme.primaryLight, warnings));

  // Main content on white
  checks.push(checkContrast('Primary Color on White', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for Consulting template
 * Single column, professional layout with colored headers and borders
 */
function validateConsultingScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background
  checks.push(checkContrast('Primary Color on White (Headers)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Primary Light on White (Borders)', scheme.primaryLight, '#ffffff', warnings));
  checks.push(checkContrast('Primary Lighter on White', scheme.primaryLighter, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for Corporate template
 * Traditional single column layout with serif fonts and colored borders
 */
function validateCorporateScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background - corporate template uses very conservative colors
  checks.push(checkContrast('Primary Color on White (Header Border)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White (Hover)', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White (Links)', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Section Header Text on White', scheme.sectionHeaderText, '#ffffff', warnings));
  checks.push(checkContrast('Bullet Color on White', scheme.bulletColor, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));

  return checks;
}

/**
 * Validation for Metrics template
 * Single column with emphasis on data and metrics
 */
function validateMetricsScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background
  checks.push(checkContrast('Primary Color on White (Headers)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Section Header Text on White', scheme.sectionHeaderText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for Hybrid ATS template
 * Single column, ATS-friendly with subtle color accents
 */
function validateHybridATSScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // All text on white background
  checks.push(checkContrast('Primary Color on White (Headers/Borders)', scheme.primary, '#ffffff', warnings));
  checks.push(checkContrast('Primary Dark on White', scheme.primaryDark, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
  checks.push(checkContrast('Accent Text Hover on White', scheme.accentTextHover, '#ffffff', warnings));
  checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  checks.push(checkContrast('Badge Text', scheme.badgeText, scheme.badgeBg, warnings));

  return checks;
}

/**
 * Validation for Technical template
 * Dark terminal theme with colored text on dark background
 */
function validateTechnicalScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Technical template uses dark background (slate-950: #020617)
  const sectionBg = '#0f172a'; // slate-900

  // Section borders and headers on dark backgrounds
  if (scheme.headerGradientStart) {
    checks.push(checkContrast('Header Border on Dark BG', scheme.headerGradientStart, sectionBg, warnings));
  }
  if (scheme.accent1) {
    checks.push(checkContrast('Summary Border on Dark BG', scheme.accent1, sectionBg, warnings));
  }
  if (scheme.accent1Dark) {
    checks.push(checkContrast('Summary Header on Dark BG', scheme.accent1Dark, sectionBg, warnings));
  }
  if (scheme.accent2) {
    checks.push(checkContrast('Skills Border on Dark BG', scheme.accent2, sectionBg, warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Skills Header on Dark BG', scheme.accent2Dark, sectionBg, warnings));
  }
  if (scheme.accent3) {
    checks.push(checkContrast('Experience Border on Dark BG', scheme.accent3, sectionBg, warnings));
  }
  if (scheme.accent3Dark) {
    checks.push(checkContrast('Experience Header/Company on Dark BG', scheme.accent3Dark, sectionBg, warnings));
  }
  if (scheme.accent4) {
    checks.push(checkContrast('Projects Border on Dark BG', scheme.accent4, sectionBg, warnings));
  }
  if (scheme.accent4Dark) {
    checks.push(checkContrast('Projects Header on Dark BG', scheme.accent4Dark, sectionBg, warnings));
  }
  if (scheme.borderColor) {
    checks.push(checkContrast('Education Border on Dark BG', scheme.borderColor, sectionBg, warnings));
  }
  if (scheme.accentText) {
    checks.push(checkContrast('Education Header on Dark BG', scheme.accentText, sectionBg, warnings));
  }

  // Primary colors used for labels and text
  checks.push(checkContrast('Primary Light (Labels) on Dark BG', scheme.primaryLight, sectionBg, warnings));
  checks.push(checkContrast('Primary Lighter (Directory Labels) on Dark BG', scheme.primaryLighter, sectionBg, warnings));

  // Badge text on badge background
  if (scheme.skillBadge1Text && scheme.skillBadge1Bg) {
    checks.push(checkContrast('Technical Skills Badge', scheme.skillBadge1Text, scheme.skillBadge1Bg, warnings));
  }
  if (scheme.skillBadge2Text && scheme.skillBadge2Bg) {
    checks.push(checkContrast('Languages Badge', scheme.skillBadge2Text, scheme.skillBadge2Bg, warnings));
  }
  if (scheme.skillBadge3Text && scheme.skillBadge3Bg) {
    checks.push(checkContrast('Frameworks Badge', scheme.skillBadge3Text, scheme.skillBadge3Bg, warnings));
  }
  if (scheme.skillBadge4Text && scheme.skillBadge4Bg) {
    checks.push(checkContrast('Tools Badge', scheme.skillBadge4Text, scheme.skillBadge4Bg, warnings));
  }

  return checks;
}

/**
 * Validation for Cyberpunk template
 * Dark cyberpunk theme with neon colors on dark background
 */
function validateCyberpunkScheme(scheme: ColorScheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Cyberpunk template uses dark background (slate-950: #020617, slate-900: #0f172a)
  const sectionBg = '#0f172a'; // slate-900 (section background)
  const headerBg = '#0f172a'; // slate-900 (header background)

  // Header section - primary color used for border and glitch lines
  if (scheme.primary) {
    checks.push(checkContrast('Header Border on Dark BG', scheme.primary, headerBg, warnings));
  }

  // Header text gradient colors on dark background
  if (scheme.primaryLight) {
    checks.push(checkContrast('Name Gradient (Primary Light) on Header BG', scheme.primaryLight, headerBg, warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Name Gradient (Accent2 Dark) on Header BG', scheme.accent2Dark, headerBg, warnings));
  }

  // Contact links in header
  if (scheme.primaryLight) {
    checks.push(checkContrast('Contact Links (Primary Light) on Header BG', scheme.primaryLight, headerBg, warnings));
  }
  if (scheme.primaryLighter) {
    checks.push(checkContrast('Contact Links Hover (Primary Lighter) on Header BG', scheme.primaryLighter, headerBg, warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Phone/GitHub (Accent2 Dark) on Header BG', scheme.accent2Dark, headerBg, warnings));
  }

  // Section borders and headers on dark backgrounds
  if (scheme.accent1) {
    checks.push(checkContrast('Summary/Experience/Education Border on Dark BG', scheme.accent1, sectionBg, warnings));
  }
  if (scheme.accent1Dark) {
    checks.push(checkContrast('Summary/Experience/Education Header on Dark BG', scheme.accent1Dark, sectionBg, warnings));
  }
  if (scheme.accent2) {
    checks.push(checkContrast('Skills/Projects Border on Dark BG', scheme.accent2, sectionBg, warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Skills/Projects Header on Dark BG', scheme.accent2Dark, sectionBg, warnings));
  }

  // Primary color used for section header prefixes and bullets
  if (scheme.primary) {
    checks.push(checkContrast('Section Prefix (//) on Dark BG', scheme.primary, sectionBg, warnings));
  }

  // Experience/Projects content colors
  if (scheme.primaryLighter) {
    checks.push(checkContrast('Position/Project Title on Dark BG', scheme.primaryLighter, sectionBg, warnings));
  }
  if (scheme.accent2Dark) {
    checks.push(checkContrast('Company/Project Links on Dark BG', scheme.accent2Dark, sectionBg, warnings));
  }

  // Badge text on badge background (slate-950: #020617)
  if (scheme.skillBadge1Text && scheme.skillBadge1Bg) {
    checks.push(checkContrast('Technical Skills Badge', scheme.skillBadge1Text, scheme.skillBadge1Bg, warnings));
  }
  if (scheme.skillBadge2Text && scheme.skillBadge2Bg) {
    checks.push(checkContrast('Languages Badge', scheme.skillBadge2Text, scheme.skillBadge2Bg, warnings));
  }
  if (scheme.skillBadge3Text && scheme.skillBadge3Bg) {
    checks.push(checkContrast('Frameworks Badge', scheme.skillBadge3Text, scheme.skillBadge3Bg, warnings));
  }
  if (scheme.skillBadge4Text && scheme.skillBadge4Bg) {
    checks.push(checkContrast('Tools Badge', scheme.skillBadge4Text, scheme.skillBadge4Bg, warnings));
  }

  // Skill category headers
  if (scheme.skillBadge1Text) {
    checks.push(checkContrast('Technical Skills Category Header on Dark BG', scheme.skillBadge1Text, sectionBg, warnings));
  }
  if (scheme.skillBadge2Text) {
    checks.push(checkContrast('Languages Category Header on Dark BG', scheme.skillBadge2Text, sectionBg, warnings));
  }
  if (scheme.skillBadge3Text) {
    checks.push(checkContrast('Frameworks Category Header on Dark BG', scheme.skillBadge3Text, sectionBg, warnings));
  }
  if (scheme.skillBadge4Text) {
    checks.push(checkContrast('Tools Category Header on Dark BG', scheme.skillBadge4Text, sectionBg, warnings));
  }

  return checks;
}

/**
 * Validates color contrast ratios for a color scheme
 * Checks all critical text/background combinations against WCAG standards
 * Uses template-specific validation logic
 * @param scheme - The color scheme to validate
 * @param templateTheme - The template theme (to determine which checks are relevant)
 * @returns Validation result with contrast checks and warnings
 */
export function validateColorScheme(scheme: ColorScheme, templateTheme: ResumeTheme = 'executive'): ColorSchemeValidation {
  let checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Use template-specific validation
  switch (templateTheme) {
    case 'executive':
      checks = validateExecutiveScheme(scheme);
      break;
    case 'professional':
      checks = validateProfessionalScheme(scheme);
      break;
    case 'academic':
      checks = validateAcademicScheme(scheme);
      break;
    case 'modern':
      checks = validateModernScheme(scheme);
      break;
    case 'creative':
      checks = validateCreativeScheme(scheme);
      break;
    case 'sidebarpro':
      checks = validateSidebarProScheme(scheme);
      break;
    case 'consulting':
      checks = validateConsultingScheme(scheme);
      break;
    case 'corporate':
      checks = validateCorporateScheme(scheme);
      break;
    case 'metrics':
      checks = validateMetricsScheme(scheme);
      break;
    case 'hybridats':
      checks = validateHybridATSScheme(scheme);
      break;
    case 'technical':
      checks = validateTechnicalScheme(scheme);
      break;
    case 'cyberpunk':
      checks = validateCyberpunkScheme(scheme);
      break;
    case 'impact':
      // Impact uses similar validation to modern/professional but with higher contrast focus
      checks = validateModernScheme(scheme);
      break;
    default:
      // For templates without color customization, use basic checks
      checks.push(checkContrast('Accent Text on White', scheme.accentText, '#ffffff', warnings));
      checks.push(checkContrast('Primary Color on White', scheme.primary, '#ffffff', warnings));
      checks.push(checkContrast('Border Color on White', scheme.borderColor, '#ffffff', warnings));
  }

  // Collect warnings from checks
  checks.forEach(check => {
    if (!check.meetsAA) {
      const existingWarning = warnings.find(w => w.includes(check.label));
      if (!existingWarning) {
        warnings.push(
          `${check.label}: ${check.ratio.toFixed(2)}:1 fails WCAG AA (needs 4.5:1 for normal text)`
        );
      }
    }
  });

  return {
    schemeId: scheme.id,
    schemeName: scheme.name,
    isValid: warnings.length === 0,
    checks,
    warnings,
  };
}

/**
 * Validates all color schemes for a template
 * @param templateTheme - The template theme
 * @returns Array of validation results for all schemes
 */
export function validateAllColorSchemes(templateTheme: ResumeTheme): ColorSchemeValidation[] {
  const schemes = getAvailableColorSchemes(templateTheme);
  return schemes.map(scheme => validateColorScheme(scheme, templateTheme));
}
