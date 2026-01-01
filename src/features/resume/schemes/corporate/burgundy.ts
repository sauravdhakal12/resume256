import { ColorScheme } from '../types';

/**
 * Burgundy color scheme - Traditional and distinguished
 * Corporate template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const burgundy: ColorScheme = {
  id: 'burgundy',
  name: 'Burgundy',
  description: 'Traditional and distinguished',
  sidebarBgFrom: '#881337', // rose-900 (not used in Corporate but required by interface)
  sidebarBgTo: '#9f1239', // rose-800 (not used in Corporate but required by interface)
  primary: '#881337', // rose-900 (header border, section borders) - WCAG AA: 9.26:1 on white
  primaryDark: '#4c0519', // rose-950 (hover states)
  primaryLight: '#9f1239', // rose-800 (lighter accents)
  primaryLighter: '#be123c', // rose-700 (subtle accents)
  accentText: '#881337', // rose-900 (links, company names)
  accentTextHover: '#4c0519', // rose-950 (link hover)
  badgeBg: '#ffe4e6', // rose-100 (not used in Corporate but required by interface)
  badgeText: '#881337', // rose-900 (not used in Corporate but required by interface)
  badgeBorder: '#fda4af', // rose-300 (not used in Corporate but required by interface)
  sectionHeaderText: '#881337', // rose-900 (section headers)
  bulletColor: '#881337', // rose-900 (bullet points)
  borderColor: '#9f1239', // rose-800 (section borders)
};

