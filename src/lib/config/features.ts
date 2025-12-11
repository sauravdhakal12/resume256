/**
 * Feature Flag Configuration System
 * 
 * Provides centralized control over feature availability with three states:
 * - enabled: Feature is available in all environments
 * - disabled: Feature is completely disabled
 * - local: Feature is only available in development/local environments
 * 
 * Features are configured via environment variables (NEXT_PUBLIC_FEATURE_*)
 * and can be checked throughout the application without database dependency.
 */

// ============================================================================
// Types & Enums
// ============================================================================

/**
 * Feature flag states
 * - PROD: Available in production and local
 * - DEV: Only available in local development
 */
export enum FeatureState {
  PROD = 'true',
  DEV = 'false',
}

/**
 * Feature identifiers
 */
export enum Feature {
  AI = 'ai',
  PDF_DEMO = 'pdf_demo',
  DEV_PANEL = 'dev_panel',
  PDF_IMPORT = 'pdf_import',
  COLOR_DEBUG = 'color_debug',
  AUTO_FILL = 'auto_fill',
  UI_LIBRARY = 'ui_library',
  DESIGN_TOKENS_DEBUG = 'design_tokens_debug',
  REQUEST_ACCESS = 'request_access',
  PROFILE_PHOTO = 'profile_photo',
}

/**
 * Feature metadata
 */
export interface FeatureConfig {
  id: Feature;
  name: string;
  description: string;
  defaultState: FeatureState;
  envVar: string;
  dependencies?: string[]; // Environment variables or services this feature depends on
}

/**
 * Feature check result
 */
export interface FeatureCheckResult {
  enabled: boolean;
  state: FeatureState;
  reason?: string;
}

// ============================================================================
// Feature Definitions
// ============================================================================

export const FEATURE_CONFIGS: Record<Feature, FeatureConfig> = {
  [Feature.AI]: {
    id: Feature.AI,
    name: 'AI Assistant',
    description: 'Gemini-powered conversational resume builder and content enhancement',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_AI',
    dependencies: ['GEMINI_API_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'],
  },
  [Feature.PDF_DEMO]: {
    id: Feature.PDF_DEMO,
    name: 'Demo PDF Generation',
    description: 'PDF generation endpoint for demo/testing purposes',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_PDF_DEMO',
    dependencies: [],
  },
  [Feature.DEV_PANEL]: {
    id: Feature.DEV_PANEL,
    name: 'Developer Panel',
    description: 'Feature flag dashboard and development tools',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_DEV_PANEL',
    dependencies: [],
  },
  [Feature.PDF_IMPORT]: {
    id: Feature.PDF_IMPORT,
    name: 'PDF Import',
    description: 'Import resume data from PDF files',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_PDF_IMPORT',
    dependencies: [],
  },
  [Feature.COLOR_DEBUG]: {
    id: Feature.COLOR_DEBUG,
    name: 'Color Debug Tools',
    description: 'WCAG color contrast validation and debugging',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_COLOR_DEBUG',
    dependencies: [],
  },
  [Feature.AUTO_FILL]: {
    id: Feature.AUTO_FILL,
    name: 'Auto Fill',
    description: 'Auto-fill resume form with demo data for testing',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_AUTO_FILL',
    dependencies: [],
  },
  [Feature.UI_LIBRARY]: {
    id: Feature.UI_LIBRARY,
    name: 'UI Library',
    description: 'Enhanced UI component library with modern design system',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_UI_LIBRARY',
    dependencies: [],
  },
  [Feature.DESIGN_TOKENS_DEBUG]: {
    id: Feature.DESIGN_TOKENS_DEBUG,
    name: 'Design Tokens Debug',
    description: 'Design system token validation and health monitoring',
    defaultState: FeatureState.DEV,
    envVar: 'NEXT_PUBLIC_FEATURE_DESIGN_TOKENS_DEBUG',
    dependencies: [],
  },
  [Feature.REQUEST_ACCESS]: {
    id: Feature.REQUEST_ACCESS,
    name: 'Request Access',
    description: 'Alpha access request functionality for landing page',
    defaultState: FeatureState.PROD,
    envVar: 'NEXT_PUBLIC_FEATURE_REQUEST_ACCESS',
    dependencies: [],
  },
  [Feature.PROFILE_PHOTO]: {
    id: Feature.PROFILE_PHOTO,
    name: 'Profile Photo',
    description: 'Profile photo upload for supported resume templates',
    defaultState: FeatureState.PROD,
    envVar: 'NEXT_PUBLIC_FEATURE_PROFILE_PHOTO',
    dependencies: [],
  },
};

// ============================================================================
// Environment Detection
// ============================================================================

/**
 * Detect if running in local/development environment
 */
export function isLocalEnvironment(): boolean {
  // Check Node environment first - most reliable
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
    return true;
  }

  // Check Vercel environment - only consider 'development' as local
  // Preview deployments are NOT local, they're staging/preview
  if (typeof process !== 'undefined' && process.env.VERCEL_ENV === 'development') {
    return true;
  }

  // Client-side check (less reliable, but catches localhost)
  if (typeof window !== 'undefined') {
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1' ||
           window.location.hostname.endsWith('.local');
  }

  // Default to false (assume production if we can't determine)
  return false;
}

/**
 * Detect if running in production environment
 */
export function isProductionEnvironment(): boolean {
  if (typeof process !== 'undefined') {
    return process.env.NODE_ENV === 'production' && 
           process.env.VERCEL_ENV === 'production';
  }
  return false;
}

// ============================================================================
// Feature Flag Utilities
// ============================================================================

/**
 * Get feature state from environment variable
 * Works in both client and server contexts (requires NEXT_PUBLIC_ prefix for client access)
 */
function getFeatureStateFromEnv(feature: Feature): FeatureState | null {
  const config = FEATURE_CONFIGS[feature];
  
  // Try to get from process.env (works on server and client if NEXT_PUBLIC_)
  let envValue: string | undefined;
  
  if (typeof process !== 'undefined' && process.env) {
    envValue = process.env[config.envVar];
  }
  
  // Client-side fallback: check window if process.env doesn't have it
  // This shouldn't be needed if env vars are properly prefixed with NEXT_PUBLIC_
  if (!envValue && typeof window !== 'undefined') {
    // Environment variables are embedded at build time in client bundles
    // This is a safety check but shouldn't be relied upon
    envValue = undefined;
  }

  if (!envValue) {
    return null;
  }

  const normalized = envValue.toLowerCase().trim();
  
  switch (normalized) {
    case 'true':
    case '1':
    case 'yes':
    case 'enabled':
      return FeatureState.PROD;
    case 'false':
    case '0':
    case 'no':
    case 'disabled':
      return FeatureState.DEV;
    default:
      console.warn(`Invalid feature flag value for ${config.envVar}: ${envValue}. Use 'true' or 'false'.`);
      return null;
  }
}

/**
 * Get the current state of a feature
 */
export function getFeatureState(feature: Feature): FeatureState {
  const config = FEATURE_CONFIGS[feature];
  
  // Check environment variable first
  const envState = getFeatureStateFromEnv(feature);
  if (envState !== null) {
    return envState;
  }

  // Fall back to default state
  return config.defaultState;
}

/**
 * Check if a feature is enabled in the current environment
 * 
 * Logic:
 * - PROD: Available in production AND local
 * - DEV: Only available in local development (NOT in production)
 */
export function isFeatureEnabled(feature: Feature): boolean {
  const state = getFeatureState(feature);
  const config = FEATURE_CONFIGS[feature];
  const isLocal = isLocalEnvironment();

  // Debug logging
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
    const envValue = process.env[config.envVar];
    const vercelEnv = process.env.VERCEL_ENV || 'undefined';
    console.debug(
      `[Feature Flag] ${config.name}:`,
      `state=${state}`,
      `isLocal=${isLocal}`,
      `envVar=${envValue || 'not set'}`,
      `VERCEL_ENV=${vercelEnv}`,
      `enabled=${state === FeatureState.PROD || (state === FeatureState.DEV && isLocal)}`
    );
  }

  if (state === FeatureState.PROD) {
    // Prod: Available everywhere (production + local)
    return true;
  } else {
    // Dev: Only available in local development
    return isLocal;
  }
}

/**
 * Check feature access with detailed result
 * Useful for API routes that need to return specific error messages
 */
export function checkFeatureAccess(feature: Feature): FeatureCheckResult {
  const state = getFeatureState(feature);
  const config = FEATURE_CONFIGS[feature];
  const isLocal = isLocalEnvironment();

  if (state === FeatureState.PROD) {
    // Prod: Available everywhere
    return {
      enabled: true,
      state,
    };
  } else {
    // Dev: Only available locally
    return {
      enabled: isLocal,
      state,
      reason: isLocal 
        ? undefined 
        : `${config.name} is only available in development environments`,
    };
  }
}

/**
 * Check if feature dependencies are satisfied
 * Returns array of missing dependencies
 */
export function checkFeatureDependencies(feature: Feature): string[] {
  const config = FEATURE_CONFIGS[feature];
  
  if (!config.dependencies || config.dependencies.length === 0) {
    return [];
  }

  const missing: string[] = [];

  for (const dep of config.dependencies) {
    if (typeof process !== 'undefined') {
      const value = process.env[dep];
      if (!value || value.trim() === '') {
        missing.push(dep);
      }
    }
  }

  return missing;
}

/**
 * Get health status for a feature
 * Includes both feature flag state and dependency checks
 */
export interface FeatureHealth {
  feature: Feature;
  name: string;
  state: FeatureState;
  enabled: boolean;
  dependencies: {
    name: string;
    satisfied: boolean;
  }[];
  healthy: boolean;
}

export function getFeatureHealth(feature: Feature): FeatureHealth {
  const config = FEATURE_CONFIGS[feature];
  const state = getFeatureState(feature);
  const enabled = isFeatureEnabled(feature);
  const missingDeps = checkFeatureDependencies(feature);

  const dependencies = (config.dependencies || []).map(dep => ({
    name: dep,
    satisfied: !missingDeps.includes(dep),
  }));

  const healthy = enabled && missingDeps.length === 0;

  return {
    feature,
    name: config.name,
    state,
    enabled,
    dependencies,
    healthy,
  };
}

/**
 * Get health status for all features
 */
export function getAllFeaturesHealth(): FeatureHealth[] {
  return Object.values(Feature).map(feature => getFeatureHealth(feature));
}

// ============================================================================
// Server-Side Guards (for API Routes)
// ============================================================================

/**
 * Create a standard feature-disabled response
 * Returns 404 to avoid leaking feature existence
 */
export function createFeatureDisabledResponse(feature: Feature): Response {
  const check = checkFeatureAccess(feature);
  
  return new Response(
    JSON.stringify({
      error: 'Not Found',
      message: check.reason || 'This feature is not available',
    }),
    {
      status: 404,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}

/**
 * Higher-order function to wrap API route handlers with feature flag check
 * Usage: export const POST = withFeatureFlag(Feature.AI, async (request) => { ... })
 */
export function withFeatureFlag(
  feature: Feature,
  handler: (request: Request, context?: unknown) => Promise<Response>
) {
  return async (request: Request, context?: unknown): Promise<Response> => {
    if (!isFeatureEnabled(feature)) {
      return createFeatureDisabledResponse(feature);
    }
    return handler(request, context);
  };
}

// ============================================================================
// Client-Side Utilities
// ============================================================================

/**
 * React hook-friendly feature check (for use in client components)
 * Note: Must be used in client components with 'use client' directive
 */
export function useFeature(feature: Feature): boolean {
  return isFeatureEnabled(feature);
}

/**
 * Get user-friendly feature status message
 */
export function getFeatureStatusMessage(feature: Feature): string {
  const check = checkFeatureAccess(feature);
  const config = FEATURE_CONFIGS[feature];

  if (check.enabled) {
    return `${config.name} is available`;
  }

  return check.reason || `${config.name} is not available`;
}
