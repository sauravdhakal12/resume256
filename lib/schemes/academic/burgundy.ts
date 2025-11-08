import { ColorScheme } from '../types';

/**
 * Burgundy color scheme - Classic university
 * Academic template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const burgundy: ColorScheme = {
  id: 'burgundy',
  name: 'Burgundy',
  description: 'Classic university',
  sidebarBgFrom: '#881337', // rose-900 (not used in Academic but required by interface)
  sidebarBgTo: '#9f1239', // rose-800 (not used in Academic but required by interface)
  primary: '#9f1239', // rose-800 (header border, section borders) - WCAG AA: 6.78:1 on white
  primaryDark: '#881337', // rose-900 (darker accents)
  primaryLight: '#e11d48', // rose-600 (lighter accents)
  primaryLighter: '#f43f5e', // rose-500
  accentText: '#9f1239', // rose-800 (links) - WCAG AA: 6.78:1 on white
  accentTextHover: '#881337', // rose-900 (link hover)
  badgeBg: '#ffe4e6', // rose-100 (not used in Academic)
  badgeText: '#881337', // rose-900 (not used in Academic)
  badgeBorder: '#fecdd3', // rose-200 (not used in Academic)
  sectionHeaderText: '#9f1239', // rose-800
  bulletColor: '#9f1239', // rose-800 - WCAG AA: 6.78:1 on white
  borderColor: '#9f1239', // rose-800 (header border, section borders)
};

