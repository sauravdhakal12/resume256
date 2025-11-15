import { ColorScheme } from '../types';

/**
 * Navy color scheme - Professional and trustworthy (default)
 * Hybrid ATS template
 */
export const navy: ColorScheme = {
  id: 'navy',
  name: 'Navy',
  description: 'Professional and trustworthy (default)',
  sidebarBgFrom: '#1e3a8a', // blue-900 (not used in Hybrid ATS but required by interface)
  sidebarBgTo: '#1e40af', // blue-800 (not used in Hybrid ATS but required by interface)
  primary: '#1e3a8a', // blue-900 (section borders, headers)
  primaryDark: '#1e293b', // slate-800 (header border, emphasized text)
  primaryLight: '#3b82f6', // blue-500
  primaryLighter: '#60a5fa', // blue-400
  accentText: '#1e40af', // blue-800 (links, accents)
  accentTextHover: '#1e3a8a', // blue-900 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (not heavily used)
  badgeText: '#334155', // slate-700
  badgeBorder: '#e2e8f0', // slate-200
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#1e3a8a', // blue-900 (section border accent)
  borderColor: '#1e3a8a', // blue-900 (header border, section borders)
};

