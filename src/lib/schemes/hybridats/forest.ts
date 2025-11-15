import { ColorScheme } from '../types';

/**
 * Forest color scheme - Natural and balanced
 * Hybrid ATS template
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Natural and balanced',
  sidebarBgFrom: '#065f46', // emerald-800 (not used in Hybrid ATS but required by interface)
  sidebarBgTo: '#064e3b', // emerald-900 (not used in Hybrid ATS but required by interface)
  primary: '#065f46', // emerald-800 (section borders, headers)
  primaryDark: '#064e3b', // emerald-900 (header border, emphasized text)
  primaryLight: '#10b981', // emerald-500
  primaryLighter: '#34d399', // emerald-400
  accentText: '#047857', // emerald-700 (links, accents)
  accentTextHover: '#065f46', // emerald-800 (link hover)
  badgeBg: '#f1f5f9', // slate-100
  badgeText: '#334155', // slate-700
  badgeBorder: '#e2e8f0', // slate-200
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#065f46', // emerald-800 (section border accent)
  borderColor: '#065f46', // emerald-800 (header border, section borders)
};

