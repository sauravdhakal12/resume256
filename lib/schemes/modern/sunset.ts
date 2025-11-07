import { ColorScheme } from '../types';

/**
 * Sunset color scheme - Warm oranges and reds
 * Modern template only
 */
export const sunset: ColorScheme = {
  id: 'sunset',
  name: 'Sunset',
  description: 'Warm oranges and reds',
  // Header gradient: orange-600 → red-600 → rose-600
  sidebarBgFrom: '#ea580c', // orange-600 (header gradient start)
  sidebarBgTo: '#e11d48', // rose-600 (header gradient end)
  primary: '#dc2626', // red-600 (header gradient middle, main accent)
  primaryDark: '#b91c1c', // red-700 (company/institution names)
  primaryLight: '#f97316', // orange-500 (section borders, lighter accents)
  primaryLighter: '#fb923c', // orange-400 (border accents, hover states)
  accentText: '#c2410c', // orange-700 (links)
  accentTextHover: '#9a3412', // orange-800 (link hover)
  // Skill badges (orange theme)
  badgeBg: '#ffedd5', // orange-100
  badgeText: '#9a3412', // orange-800
  badgeBorder: '#fed7aa', // orange-200
  sectionHeaderText: '#dc2626', // red-600 (not used in Modern)
  bulletColor: '#ea580c', // orange-600 (bullet points)
  borderColor: '#e11d48', // rose-600 (section left borders)
};

