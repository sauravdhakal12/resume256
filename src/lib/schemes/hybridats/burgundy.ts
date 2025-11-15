import { ColorScheme } from '../types';

/**
 * Burgundy color scheme - Sophisticated and distinctive
 * Hybrid ATS template
 */
export const burgundy: ColorScheme = {
  id: 'burgundy',
  name: 'Burgundy',
  description: 'Sophisticated and distinctive',
  sidebarBgFrom: '#881337', // rose-900 (not used in Hybrid ATS but required by interface)
  sidebarBgTo: '#9f1239', // rose-800 (not used in Hybrid ATS but required by interface)
  primary: '#881337', // rose-900 (section borders, headers)
  primaryDark: '#4c0519', // rose-950 (header border, emphasized text)
  primaryLight: '#e11d48', // rose-600
  primaryLighter: '#f43f5e', // rose-500
  accentText: '#9f1239', // rose-800 (links, accents)
  accentTextHover: '#881337', // rose-900 (link hover)
  badgeBg: '#f1f5f9', // slate-100
  badgeText: '#334155', // slate-700
  badgeBorder: '#e2e8f0', // slate-200
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#881337', // rose-900 (section border accent)
  borderColor: '#881337', // rose-900 (header border, section borders)
};

