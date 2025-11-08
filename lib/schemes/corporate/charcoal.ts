import { ColorScheme } from '../types';

/**
 * Charcoal color scheme - Classic corporate gray
 * Corporate template only (default)
 * WCAG AA compliant for all text on white backgrounds
 */
export const charcoal: ColorScheme = {
  id: 'charcoal',
  name: 'Charcoal',
  description: 'Classic corporate gray (default)',
  sidebarBgFrom: '#1e293b', // slate-800 (not used in Corporate but required by interface)
  sidebarBgTo: '#0f172a', // slate-900 (not used in Corporate but required by interface)
  primary: '#0f172a', // slate-900 (header border, section borders) - WCAG AA: 16.05:1 on white
  primaryDark: '#020617', // slate-950 (hover states)
  primaryLight: '#334155', // slate-700 (lighter accents)
  primaryLighter: '#475569', // slate-600 (subtle accents)
  accentText: '#0f172a', // slate-900 (links, company names)
  accentTextHover: '#020617', // slate-950 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (not used in Corporate but required by interface)
  badgeText: '#334155', // slate-700 (not used in Corporate but required by interface)
  badgeBorder: '#cbd5e1', // slate-300 (not used in Corporate but required by interface)
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#0f172a', // slate-900 (bullet points)
  borderColor: '#1e293b', // slate-800 (section borders)
};

