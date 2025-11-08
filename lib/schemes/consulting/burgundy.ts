import { ColorScheme } from '../types';

/**
 * Burgundy color scheme - Sophisticated deep red
 * Consulting template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const burgundy: ColorScheme = {
  id: 'burgundy',
  name: 'Burgundy',
  description: 'Sophisticated deep red',
  sidebarBgFrom: '#881337', // rose-900 (not used in Consulting but required by interface)
  sidebarBgTo: '#9f1239', // rose-800 (not used in Consulting but required by interface)
  primary: '#881337', // rose-900 (header border, section borders, strong accents) - WCAG AA: 9.26:1 on white
  primaryDark: '#4c0519', // rose-950 (hover states)
  primaryLight: '#e11d48', // rose-600 (lighter borders) - WCAG AA: 4.69:1 on white
  primaryLighter: '#e11d48', // rose-600 (subtle borders) - WCAG AA: 4.69:1 on white
  accentText: '#9f1239', // rose-800 (links) - WCAG AA: 6.89:1 on white
  accentTextHover: '#881337', // rose-900 (link hover)
  badgeBg: '#ffe4e6', // rose-100 (skill badges)
  badgeText: '#881337', // rose-900 (badge text)
  badgeBorder: '#fda4af', // rose-300 (badge borders)
  sectionHeaderText: '#881337', // rose-900 (not used differently in Consulting)
  bulletColor: '#881337', // rose-900 (bullet points)
  borderColor: '#e11d48', // rose-600 (general borders) - WCAG AA: 4.69:1 on white
};

