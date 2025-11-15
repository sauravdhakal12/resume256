import { ColorScheme } from '../types';

/**
 * Teal color scheme - Clean and professional
 * Professional template only
 */
export const teal: ColorScheme = {
  id: 'teal',
  name: 'Teal',
  description: 'Clean and professional (default)',
  sidebarBgFrom: '#0f766e', // teal-700 (not used in Professional but required by interface)
  sidebarBgTo: '#115e59', // teal-800 (not used in Professional but required by interface)
  primary: '#0f766e', // teal-700 (accent bars, bullets) - WCAG AA: 5.47:1 on white
  primaryDark: '#0f766e', // teal-700 (company names, links)
  primaryLight: '#14b8a6', // teal-500
  primaryLighter: '#5eead4', // teal-300
  accentText: '#0f766e', // teal-700 (links)
  accentTextHover: '#115e59', // teal-800 (link hover)
  badgeBg: '#ccfbf1', // teal-100 (not used in Professional)
  badgeText: '#134e4a', // teal-900 (not used in Professional)
  badgeBorder: '#99f6e4', // teal-200 (not used in Professional)
  sectionHeaderText: '#0d9488', // teal-600 (not used in Professional)
  bulletColor: '#0f766e', // teal-700 - WCAG AA: 5.47:1 on white
  borderColor: '#1e293b', // slate-800 (header border)
};

