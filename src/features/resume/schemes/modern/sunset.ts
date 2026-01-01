import { ColorScheme } from '../types';

/**
 * Sunset color scheme - Warm oranges and reds
 * Modern template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const sunset: ColorScheme = {
  id: 'sunset',
  name: 'Sunset',
  description: 'Warm oranges and reds',
  // Header gradient: orange-700 → red-600 → rose-600
  sidebarBgFrom: '#c2410c', // orange-700 (header gradient start) - WCAG AA: 5.17:1 on white
  sidebarBgTo: '#e11d48', // rose-600 (header gradient end) - WCAG AA: 4.69:1 on white
  primary: '#dc2626', // red-600 (header gradient middle, main accent) - WCAG AA: 4.84:1 on white
  primaryDark: '#b91c1c', // red-700 (company/institution names)
  primaryLight: '#c2410c', // orange-700 (section borders, lighter accents) - WCAG AA: 5.17:1 on white
  primaryLighter: '#c2410c', // orange-700 (border accents, hover states) - WCAG AA: 5.17:1 on white
  accentText: '#c2410c', // orange-700 (links)
  accentTextHover: '#9a3412', // orange-800 (link hover)
  // Skill badges (orange theme)
  badgeBg: '#ffedd5', // orange-100
  badgeText: '#9a3412', // orange-800
  badgeBorder: '#fed7aa', // orange-200
  sectionHeaderText: '#dc2626', // red-600 (not used in Modern)
  bulletColor: '#c2410c', // orange-700 (bullet points) - WCAG AA: 5.17:1 on white
  borderColor: '#e11d48', // rose-600 (section left borders) - WCAG AA: 4.69:1 on white
};

