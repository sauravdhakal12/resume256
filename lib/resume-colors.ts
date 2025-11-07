import { ResumeTheme } from './types';
import { getContrast, meetsContrastGuidelines } from 'polished';
import {
  ColorScheme,
  PROFESSIONAL_COLOR_SCHEMES,
  EXECUTIVE_COLOR_SCHEMES,
  MODERN_COLOR_SCHEMES,
  CONSULTING_COLOR_SCHEMES,
  SIDEBARPRO_COLOR_SCHEMES,
  CREATIVE_COLOR_SCHEMES,
  METRICS_COLOR_SCHEMES,
  HYBRIDATS_COLOR_SCHEMES
} from './schemes';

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
    supportsCustomColors: true,
    defaultScheme: 'charcoal',
    availableSchemes: CONSULTING_COLOR_SCHEMES,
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
    supportsCustomColors: true,
    defaultScheme: 'slate',
    availableSchemes: SIDEBARPRO_COLOR_SCHEMES,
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
 * @param templateTheme - The template theme (to determine which checks are relevant)
 * @returns Validation result with contrast checks and warnings
 */
export function validateColorScheme(scheme: ColorScheme, templateTheme: ResumeTheme = 'executive'): ColorSchemeValidation {
  const checks: ContrastCheck[] = [];
  const warnings: string[] = [];

  // Determine if template uses sidebar
  const hasSidebar = templateTheme === 'executive';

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

  // Sidebar-specific checks (only for templates with sidebars)
  if (hasSidebar) {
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

    // Check badge text on badge background (used in Executive template)
    checks.push(
      checkContrast(
        'Badge Text',
        scheme.badgeText,
        scheme.badgeBg
      )
    );
  }

  // Common checks for all templates (text on white background)
  checks.push(
    checkContrast(
      'Accent Text on White',
      scheme.accentText,
      '#ffffff'
    )
  );

  // Check primary color visibility on white (for borders/bullets)
  // Note: For Professional template, bullets use primary color on white
  checks.push(
    checkContrast(
      'Primary Color on White (Bullets/Accents)',
      scheme.primary,
      '#ffffff'
    )
  );

  // Check primary color variations on white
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
  return schemes.map(scheme => validateColorScheme(scheme, templateTheme));
}
