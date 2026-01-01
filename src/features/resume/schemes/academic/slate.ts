import { ColorScheme } from '../types';

/**
 * Slate color scheme - Neutral professional
 * Academic template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const slate: ColorScheme = {
  id: 'slate',
  name: 'Slate',
  description: 'Neutral professional',
  sidebarBgFrom: '#0f172a', // slate-900 (not used in Academic but required by interface)
  sidebarBgTo: '#1e293b', // slate-800 (not used in Academic but required by interface)
  primary: '#1e293b', // slate-800 (header border, section borders) - WCAG AA: 11.62:1 on white
  primaryDark: '#0f172a', // slate-900 (darker accents)
  primaryLight: '#475569', // slate-600 (lighter accents)
  primaryLighter: '#64748b', // slate-500
  accentText: '#334155', // slate-700 (links) - WCAG AA: 8.59:1 on white
  accentTextHover: '#1e293b', // slate-800 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (not used in Academic)
  badgeText: '#0f172a', // slate-900 (not used in Academic)
  badgeBorder: '#e2e8f0', // slate-200 (not used in Academic)
  sectionHeaderText: '#1e293b', // slate-800
  bulletColor: '#1e293b', // slate-800 - WCAG AA: 11.62:1 on white
  borderColor: '#1e293b', // slate-800 (header border, section borders)
};

