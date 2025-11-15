import { ColorScheme } from '../types';

/**
 * Ocean color scheme - Cool blues and teals
 * Modern template only (default)
 * WCAG AA compliant for all text on white backgrounds
 */
export const ocean: ColorScheme = {
  id: 'ocean',
  name: 'Ocean',
  description: 'Cool blues and teals (default)',
  // Header gradient: sky-700 → cyan-700 → teal-700
  sidebarBgFrom: '#0369a1', // sky-700 (header gradient start) - WCAG AA: 5.93:1 on white
  sidebarBgTo: '#0f766e', // teal-700 (header gradient end) - WCAG AA: 5.47:1 on white
  primary: '#0e7490', // cyan-700 (header gradient middle, main accent) - WCAG AA: 5.36:1 on white
  primaryDark: '#0e7490', // cyan-700 (company/institution names)
  primaryLight: '#0e7490', // cyan-700 (section borders, lighter accents) - WCAG AA: 5.36:1 on white
  primaryLighter: '#0e7490', // cyan-700 (border accents, hover states) - WCAG AA: 5.36:1 on white
  accentText: '#0369a1', // sky-700 (links)
  accentTextHover: '#075985', // sky-800 (link hover)
  // Skill badges (sky theme)
  badgeBg: '#e0f2fe', // sky-100
  badgeText: '#075985', // sky-800
  badgeBorder: '#bae6fd', // sky-200
  sectionHeaderText: '#0e7490', // cyan-700 (not used in Modern)
  bulletColor: '#0369a1', // sky-700 (bullet points) - WCAG AA: 5.93:1 on white
  borderColor: '#0f766e', // teal-700 (section left borders) - WCAG AA: 5.47:1 on white
};

