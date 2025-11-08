import { ColorScheme } from '../types';

/**
 * Purple color scheme - Royal purples and violets
 * Modern template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const purple: ColorScheme = {
  id: 'purple',
  name: 'Purple',
  description: 'Royal purples and violets',
  // Header gradient: purple-600 → violet-600 → fuchsia-600
  sidebarBgFrom: '#9333ea', // purple-600 (header gradient start) - WCAG AA: 5.38:1 on white
  sidebarBgTo: '#c026d3', // fuchsia-600 (header gradient end) - WCAG AA: 4.71:1 on white
  primary: '#7c3aed', // violet-600 (header gradient middle, main accent) - WCAG AA: 5.71:1 on white
  primaryDark: '#6d28d9', // violet-700 (company/institution names)
  primaryLight: '#9333ea', // purple-600 (section borders, lighter accents) - WCAG AA: 5.38:1 on white
  primaryLighter: '#9333ea', // purple-600 (border accents, hover states) - WCAG AA: 5.38:1 on white
  accentText: '#7e22ce', // purple-700 (links)
  accentTextHover: '#6b21a8', // purple-800 (link hover)
  // Skill badges (purple theme)
  badgeBg: '#f3e8ff', // purple-100
  badgeText: '#6b21a8', // purple-800
  badgeBorder: '#e9d5ff', // purple-200
  sectionHeaderText: '#7c3aed', // violet-600 (not used in Modern)
  bulletColor: '#9333ea', // purple-600 (bullet points) - WCAG AA: 5.38:1 on white
  borderColor: '#c026d3', // fuchsia-600 (section left borders) - WCAG AA: 4.71:1 on white
};

