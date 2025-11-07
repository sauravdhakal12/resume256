import { ColorScheme } from '../types';

/**
 * Forest color scheme - Rich greens
 * Modern template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Rich greens',
  // Header gradient: emerald-600 → green-600 → teal-600
  sidebarBgFrom: '#059669', // emerald-600 (header gradient start)
  sidebarBgTo: '#0d9488', // teal-600 (header gradient end)
  primary: '#15803d', // green-700 (header gradient middle, main accent) - WCAG AA: 5.02:1 on white
  primaryDark: '#15803d', // green-700 (company/institution names)
  primaryLight: '#10b981', // emerald-500 (section borders, lighter accents)
  primaryLighter: '#34d399', // emerald-400 (border accents, hover states)
  accentText: '#047857', // emerald-700 (links)
  accentTextHover: '#065f46', // emerald-800 (link hover)
  // Skill badges (emerald theme)
  badgeBg: '#d1fae5', // emerald-100
  badgeText: '#065f46', // emerald-800
  badgeBorder: '#a7f3d0', // emerald-200
  sectionHeaderText: '#15803d', // green-700 (not used in Modern)
  bulletColor: '#059669', // emerald-600 (bullet points)
  borderColor: '#0f766e', // teal-700 (section left borders) - WCAG AA: 5.47:1 on white
};

