import { ResumeTheme } from './types';
import { getContrast, meetsContrastGuidelines } from 'polished';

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

/**
 * Color scheme definition for resume templates
 * Each scheme defines all color variations needed for consistent theming
 */
export interface ColorScheme {
  id: string;
  name: string;
  description: string;
  
  // Sidebar colors
  sidebarBgFrom: string;
  sidebarBgTo: string;
  
  // Primary accent colors (for headers, bullets, borders)
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryLighter: string;
  
  // Text colors on white backgrounds
  accentText: string;
  accentTextHover: string;
  
  // Badge/tag colors
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  
  // Sidebar text colors
  sectionHeaderText: string;
  bulletColor: string;
  
  // Border colors
  borderColor: string;
}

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
 * Executive template color schemes
 */
const EXECUTIVE_COLOR_SCHEMES: ColorScheme[] = [
  {
    id: 'amber',
    name: 'Amber',
    description: 'Warm and professional (default)',
    sidebarBgFrom: '#1e293b', // slate-800
    sidebarBgTo: '#0f172a', // slate-900
    primary: '#b45309', // amber-700 (WCAG AA compliant on white: 5.02:1)
    primaryDark: '#b45309', // amber-700
    primaryLight: '#fbbf24', // amber-400
    primaryLighter: '#fcd34d', // amber-300
    accentText: '#b45309', // amber-700
    accentTextHover: '#92400e', // amber-800
    badgeBg: '#fef3c7', // amber-100
    badgeText: '#78350f', // amber-900
    badgeBorder: '#fde68a', // amber-200
    sectionHeaderText: '#fbbf24', // amber-400
    bulletColor: '#f59e0b', // amber-500
    borderColor: '#b45309', // amber-700 (WCAG AA compliant on white: 5.02:1)
  },
  {
    id: 'navy',
    name: 'Navy',
    description: 'Classic corporate blue',
    sidebarBgFrom: '#1e3a8a', // blue-900
    sidebarBgTo: '#1e40af', // blue-800
    primary: '#2563eb', // blue-600
    primaryDark: '#1d4ed8', // blue-700
    primaryLight: '#3b82f6', // blue-500
    primaryLighter: '#93c5fd', // blue-300 (WCAG AA compliant on sidebar)
    accentText: '#1e40af', // blue-800
    accentTextHover: '#1e3a8a', // blue-900
    badgeBg: '#dbeafe', // blue-100
    badgeText: '#1e3a8a', // blue-900
    badgeBorder: '#bfdbfe', // blue-200
    sectionHeaderText: '#93c5fd', // blue-300 (WCAG AA compliant on dark sidebar: 5.76:1)
    bulletColor: '#93c5fd', // blue-300 (WCAG AA compliant on dark sidebar: 5.76:1)
    borderColor: '#2563eb', // blue-600
  },
  {
    id: 'emerald',
    name: 'Emerald',
    description: 'Fresh and modern green',
    sidebarBgFrom: '#064e3b', // emerald-900
    sidebarBgTo: '#065f46', // emerald-800
    primary: '#047857', // emerald-700 (WCAG AA compliant on white: 5.50:1)
    primaryDark: '#047857', // emerald-700
    primaryLight: '#34d399', // emerald-400
    primaryLighter: '#6ee7b7', // emerald-300
    accentText: '#047857', // emerald-700
    accentTextHover: '#065f46', // emerald-800
    badgeBg: '#d1fae5', // emerald-100
    badgeText: '#064e3b', // emerald-900
    badgeBorder: '#a7f3d0', // emerald-200
    sectionHeaderText: '#6ee7b7', // emerald-300 (WCAG AA compliant on both sidebar gradients)
    bulletColor: '#34d399', // emerald-400 (WCAG AA compliant on dark sidebar: 5.06:1)
    borderColor: '#047857', // emerald-700 (WCAG AA compliant on white: 5.50:1)
  },
  {
    id: 'ruby',
    name: 'Ruby',
    description: 'Bold and confident red',
    sidebarBgFrom: '#881337', // rose-900
    sidebarBgTo: '#9f1239', // rose-800
    primary: '#e11d48', // rose-600
    primaryDark: '#be123c', // rose-700
    primaryLight: '#f43f5e', // rose-500
    primaryLighter: '#fecdd3', // rose-200 (WCAG AA compliant on sidebar)
    accentText: '#9f1239', // rose-800
    accentTextHover: '#881337', // rose-900
    badgeBg: '#ffe4e6', // rose-100
    badgeText: '#881337', // rose-900
    badgeBorder: '#fecdd3', // rose-200
    sectionHeaderText: '#fecdd3', // rose-200 (WCAG AA compliant on both sidebar gradients)
    bulletColor: '#fda4af', // rose-300 (WCAG AA compliant on dark sidebar: 5.05:1)
    borderColor: '#e11d48', // rose-600
  },
  {
    id: 'slate',
    name: 'Slate',
    description: 'Sophisticated and minimalist',
    sidebarBgFrom: '#1e293b', // slate-800
    sidebarBgTo: '#0f172a', // slate-900
    primary: '#64748b', // slate-500
    primaryDark: '#475569', // slate-600
    primaryLight: '#94a3b8', // slate-400
    primaryLighter: '#cbd5e1', // slate-300
    accentText: '#334155', // slate-700
    accentTextHover: '#1e293b', // slate-800
    badgeBg: '#f1f5f9', // slate-100
    badgeText: '#0f172a', // slate-900
    badgeBorder: '#e2e8f0', // slate-200
    sectionHeaderText: '#94a3b8', // slate-400
    bulletColor: '#94a3b8', // slate-400 (improved contrast on dark sidebar)
    borderColor: '#64748b', // slate-500
  },
  {
    id: 'violet',
    name: 'Violet',
    description: 'Creative and innovative',
    sidebarBgFrom: '#4c1d95', // violet-900
    sidebarBgTo: '#5b21b6', // violet-800
    primary: '#7c3aed', // violet-600
    primaryDark: '#6d28d9', // violet-700
    primaryLight: '#8b5cf6', // violet-500
    primaryLighter: '#c4b5fd', // violet-300 (WCAG AA compliant on sidebar)
    accentText: '#5b21b6', // violet-800
    accentTextHover: '#4c1d95', // violet-900
    badgeBg: '#ede9fe', // violet-100
    badgeText: '#4c1d95', // violet-900
    badgeBorder: '#ddd6fe', // violet-200
    sectionHeaderText: '#c4b5fd', // violet-300 (WCAG AA compliant on dark sidebar: 5.93:1)
    bulletColor: '#c4b5fd', // violet-300 (WCAG AA compliant on dark sidebar: 5.93:1)
    borderColor: '#7c3aed', // violet-600
  },
];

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
  // All other templates don't support color customization yet
  professional: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  modern: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  minimal: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  creative: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  technical: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  compact: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  cyberpunk: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  corporate: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  consulting: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  academic: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  classicats: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  sidebarpro: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  amazonlp: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  googleswe: {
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
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  metrics: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
  },
  simpleats: {
    supportsCustomColors: false,
    defaultScheme: '',
    availableSchemes: [],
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
 * Validates color contrast ratios for a color scheme
 * Checks all critical text/background combinations against WCAG standards
 * @param scheme - The color scheme to validate
 * @returns Validation result with contrast checks and warnings
 */
export function validateColorScheme(scheme: ColorScheme): ColorSchemeValidation {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Helper function to create a contrast check
  const checkContrast = (
    label: string,
    foreground: string,
    background: string
  ): ContrastCheck => {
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
  };

  // Check sidebar text on sidebar background
  checks.push(
    checkContrast(
      'Sidebar Section Headers',
      scheme.sectionHeaderText,
      scheme.sidebarBgFrom
    )
  );

  // Check white text on sidebar (common for contact info)
  checks.push(
    checkContrast(
      'White Text on Sidebar',
      '#ffffff',
      scheme.sidebarBgFrom
    )
  );

  // Check badge text on badge background
  checks.push(
    checkContrast(
      'Badge Text',
      scheme.badgeText,
      scheme.badgeBg
    )
  );

  // Check accent text on white background
  checks.push(
    checkContrast(
      'Accent Text on White',
      scheme.accentText,
      '#ffffff'
    )
  );

  // Check primary color visibility on white (for borders/bullets)
  checks.push(
    checkContrast(
      'Primary Color on White',
      scheme.primary,
      '#ffffff'
    )
  );

  // Check bullet color on sidebar
  checks.push(
    checkContrast(
      'Bullets on Sidebar',
      scheme.bulletColor,
      scheme.sidebarBgFrom
    )
  );

  // Check sidebar gradient end color (sidebarBgTo)
  checks.push(
    checkContrast(
      'White Text on Sidebar (Gradient End)',
      '#ffffff',
      scheme.sidebarBgTo
    )
  );

  checks.push(
    checkContrast(
      'Section Headers on Sidebar (Gradient End)',
      scheme.sectionHeaderText,
      scheme.sidebarBgTo
    )
  );

  // Check primary color variations on white
  // Note: primaryLight and primaryLighter are only used on dark sidebar backgrounds,
  // not on white, so we don't validate them on white
  checks.push(
    checkContrast(
      'Primary Dark on White',
      scheme.primaryDark,
      '#ffffff'
    )
  );

  // Check accent text hover state
  checks.push(
    checkContrast(
      'Accent Text Hover on White',
      scheme.accentTextHover,
      '#ffffff'
    )
  );

  // Check primaryLighter on sidebar backgrounds (actual usage in template)
  checks.push(
    checkContrast(
      'Primary Lighter on Sidebar',
      scheme.primaryLighter,
      scheme.sidebarBgFrom
    )
  );

  checks.push(
    checkContrast(
      'Primary Lighter on Sidebar (Gradient End)',
      scheme.primaryLighter,
      scheme.sidebarBgTo
    )
  );

  // Note: Badge borders are decorative and don't need to meet text contrast requirements
  // We don't validate badge border contrast

  // Check general border color
  checks.push(
    checkContrast(
      'Border Color on White',
      scheme.borderColor,
      '#ffffff'
    )
  );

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
  return schemes.map(validateColorScheme);
}
