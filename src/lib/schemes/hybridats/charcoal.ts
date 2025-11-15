import { ColorScheme } from '../types';

/**
 * Charcoal color scheme - Classic and conservative
 * Hybrid ATS template
 */
export const charcoal: ColorScheme = {
  id: 'charcoal',
  name: 'Charcoal',
  description: 'Classic and conservative',
  sidebarBgFrom: '#1e293b', // slate-800 (not used in Hybrid ATS but required by interface)
  sidebarBgTo: '#0f172a', // slate-900 (not used in Hybrid ATS but required by interface)
  primary: '#1e293b', // slate-800 (section borders, headers)
  primaryDark: '#0f172a', // slate-900 (header border, emphasized text)
  primaryLight: '#475569', // slate-600
  primaryLighter: '#64748b', // slate-500
  accentText: '#334155', // slate-700 (links, accents)
  accentTextHover: '#1e293b', // slate-800 (link hover)
  badgeBg: '#f1f5f9', // slate-100
  badgeText: '#334155', // slate-700
  badgeBorder: '#e2e8f0', // slate-200
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#1e293b', // slate-800 (section border accent)
  borderColor: '#1e293b', // slate-800 (header border, section borders)
};

