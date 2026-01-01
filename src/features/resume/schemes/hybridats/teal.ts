import { ColorScheme } from '../types';

/**
 * Teal color scheme - Modern and approachable
 * Hybrid ATS template
 */
export const teal: ColorScheme = {
  id: 'teal',
  name: 'Teal',
  description: 'Modern and approachable',
  sidebarBgFrom: '#115e59', // teal-800 (not used in Hybrid ATS but required by interface)
  sidebarBgTo: '#134e4a', // teal-900 (not used in Hybrid ATS but required by interface)
  primary: '#115e59', // teal-800 (section borders, headers)
  primaryDark: '#134e4a', // teal-900 (header border, emphasized text)
  primaryLight: '#14b8a6', // teal-500
  primaryLighter: '#2dd4bf', // teal-400
  accentText: '#0f766e', // teal-700 (links, accents)
  accentTextHover: '#115e59', // teal-800 (link hover)
  badgeBg: '#f1f5f9', // slate-100
  badgeText: '#334155', // slate-700
  badgeBorder: '#e2e8f0', // slate-200
  sectionHeaderText: '#0f172a', // slate-900 (section headers)
  bulletColor: '#115e59', // teal-800 (section border accent)
  borderColor: '#115e59', // teal-800 (header border, section borders)
};

