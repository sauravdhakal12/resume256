import { ColorScheme } from '../types';

/**
 * Forest color scheme - Scholarly green
 * Academic template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Scholarly green',
  sidebarBgFrom: '#14532d', // green-900 (not used in Academic but required by interface)
  sidebarBgTo: '#15803d', // green-700 (not used in Academic but required by interface)
  primary: '#15803d', // green-700 (header border, section borders) - WCAG AA: 5.15:1 on white
  primaryDark: '#14532d', // green-900 (darker accents)
  primaryLight: '#22c55e', // green-500 (lighter accents)
  primaryLighter: '#4ade80', // green-400
  accentText: '#15803d', // green-700 (links) - WCAG AA: 5.15:1 on white
  accentTextHover: '#14532d', // green-900 (link hover)
  badgeBg: '#dcfce7', // green-100 (not used in Academic)
  badgeText: '#14532d', // green-900 (not used in Academic)
  badgeBorder: '#bbf7d0', // green-200 (not used in Academic)
  sectionHeaderText: '#15803d', // green-700
  bulletColor: '#15803d', // green-700 - WCAG AA: 5.15:1 on white
  borderColor: '#15803d', // green-700 (header border, section borders)
};

