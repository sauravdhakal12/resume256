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
  // Header gradient: sky-600 → cyan-600 → teal-600
  sidebarBgFrom: '#0284c7', // sky-600 (header gradient start)
  sidebarBgTo: '#0d9488', // teal-600 (header gradient end)
  primary: '#0e7490', // cyan-700 (header gradient middle, main accent) - WCAG AA: 5.36:1 on white
  primaryDark: '#0e7490', // cyan-700 (company/institution names)
  primaryLight: '#06b6d4', // cyan-500 (section borders, lighter accents)
  primaryLighter: '#22d3ee', // cyan-400 (border accents, hover states)
  accentText: '#0369a1', // sky-700 (links)
  accentTextHover: '#075985', // sky-800 (link hover)
  // Skill badges (sky theme)
  badgeBg: '#e0f2fe', // sky-100
  badgeText: '#075985', // sky-800
  badgeBorder: '#bae6fd', // sky-200
  sectionHeaderText: '#0e7490', // cyan-700 (not used in Modern)
  bulletColor: '#0284c7', // sky-600 (bullet points)
  borderColor: '#0f766e', // teal-700 (section left borders) - WCAG AA: 5.47:1 on white
};

