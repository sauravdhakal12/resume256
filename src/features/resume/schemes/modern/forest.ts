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
  // Header gradient: emerald-700 → green-700 → teal-700
  sidebarBgFrom: '#047857', // emerald-700 (header gradient start) - WCAG AA: 5.50:1 on white
  sidebarBgTo: '#0f766e', // teal-700 (header gradient end) - WCAG AA: 5.47:1 on white
  primary: '#15803d', // green-700 (header gradient middle, main accent) - WCAG AA: 5.02:1 on white
  primaryDark: '#15803d', // green-700 (company/institution names)
  primaryLight: '#047857', // emerald-700 (section borders, lighter accents) - WCAG AA: 5.50:1 on white
  primaryLighter: '#047857', // emerald-700 (border accents, hover states) - WCAG AA: 5.50:1 on white
  accentText: '#047857', // emerald-700 (links)
  accentTextHover: '#065f46', // emerald-800 (link hover)
  // Skill badges (emerald theme)
  badgeBg: '#d1fae5', // emerald-100
  badgeText: '#065f46', // emerald-800
  badgeBorder: '#a7f3d0', // emerald-200
  sectionHeaderText: '#15803d', // green-700 (not used in Modern)
  bulletColor: '#047857', // emerald-700 (bullet points) - WCAG AA: 5.50:1 on white
  borderColor: '#0f766e', // teal-700 (section left borders) - WCAG AA: 5.47:1 on white
};

