import { ColorScheme } from '../types';

/**
 * Navy color scheme - Traditional academic
 * Academic template only (default)
 * WCAG AA compliant for all text on white backgrounds
 */
export const navy: ColorScheme = {
  id: 'navy',
  name: 'Navy',
  description: 'Traditional academic (default)',
  sidebarBgFrom: '#1e3a8a', // blue-900 (not used in Academic but required by interface)
  sidebarBgTo: '#1e40af', // blue-800 (not used in Academic but required by interface)
  primary: '#1e40af', // blue-800 (header border, section borders) - WCAG AA: 7.29:1 on white
  primaryDark: '#1e3a8a', // blue-900 (darker accents)
  primaryLight: '#3b82f6', // blue-500 (lighter accents)
  primaryLighter: '#60a5fa', // blue-400
  accentText: '#1e40af', // blue-800 (links) - WCAG AA: 7.29:1 on white
  accentTextHover: '#1e3a8a', // blue-900 (link hover)
  badgeBg: '#dbeafe', // blue-100 (not used in Academic)
  badgeText: '#1e3a8a', // blue-900 (not used in Academic)
  badgeBorder: '#bfdbfe', // blue-200 (not used in Academic)
  sectionHeaderText: '#1e40af', // blue-800
  bulletColor: '#1e40af', // blue-800 - WCAG AA: 7.29:1 on white
  borderColor: '#1e40af', // blue-800 (header border, section borders)
};

