import { ColorScheme } from '../types';

/**
 * Navy color scheme - Trustworthy and established
 * Corporate template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const navy: ColorScheme = {
  id: 'navy',
  name: 'Navy',
  description: 'Trustworthy and established',
  sidebarBgFrom: '#1e3a8a', // blue-900 (not used in Corporate but required by interface)
  sidebarBgTo: '#1e40af', // blue-800 (not used in Corporate but required by interface)
  primary: '#1e3a8a', // blue-900 (header border, section borders) - WCAG AA: 10.36:1 on white
  primaryDark: '#1e293b', // slate-800 (hover states - very dark)
  primaryLight: '#1e40af', // blue-800 (lighter accents)
  primaryLighter: '#1d4ed8', // blue-700 (subtle accents)
  accentText: '#1e3a8a', // blue-900 (links, company names)
  accentTextHover: '#1e293b', // slate-800 (link hover)
  badgeBg: '#dbeafe', // blue-100 (not used in Corporate but required by interface)
  badgeText: '#1e3a8a', // blue-900 (not used in Corporate but required by interface)
  badgeBorder: '#93c5fd', // blue-300 (not used in Corporate but required by interface)
  sectionHeaderText: '#1e3a8a', // blue-900 (section headers)
  bulletColor: '#1e3a8a', // blue-900 (bullet points)
  borderColor: '#1e40af', // blue-800 (section borders)
};

