import { ColorScheme } from '../types';

/**
 * Slate color scheme - Sophisticated and minimalist
 * Shared base with template-specific variants for contrast requirements
 */

const SLATE_BASE = {
  id: 'slate',
  name: 'Slate',
  sidebarBgFrom: '#1e293b', // slate-800
  sidebarBgTo: '#0f172a', // slate-900
  primary: '#64748b', // slate-500
  primaryDark: '#475569', // slate-600
  primaryLight: '#94a3b8', // slate-400
  primaryLighter: '#cbd5e1', // slate-300
  badgeBg: '#f1f5f9', // slate-100
  badgeText: '#0f172a', // slate-900
  badgeBorder: '#e2e8f0', // slate-200
};

/**
 * Slate scheme for Professional template
 * Uses darker colors for text on white background
 */
export const slateProfessional: ColorScheme = {
  ...SLATE_BASE,
  description: 'Sophisticated minimalist',
  accentText: '#475569', // slate-600
  accentTextHover: '#334155', // slate-700
  sectionHeaderText: '#64748b', // slate-500
  bulletColor: '#64748b', // slate-500
  borderColor: '#1e293b', // slate-800
};

/**
 * Slate scheme for Executive template
 * Uses lighter colors for text on dark sidebar (improved contrast)
 */
export const slateExecutive: ColorScheme = {
  ...SLATE_BASE,
  description: 'Sophisticated and minimalist',
  accentText: '#334155', // slate-700
  accentTextHover: '#1e293b', // slate-800
  sectionHeaderText: '#94a3b8', // slate-400
  bulletColor: '#94a3b8', // slate-400 (improved contrast on dark sidebar)
  borderColor: '#64748b', // slate-500
};

