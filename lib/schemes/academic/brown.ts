import { ColorScheme } from '../types';

/**
 * Brown color scheme - Classic scholarly
 * Academic template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const brown: ColorScheme = {
  id: 'brown',
  name: 'Brown',
  description: 'Classic scholarly',
  sidebarBgFrom: '#431407', // orange-950 (not used in Academic but required by interface)
  sidebarBgTo: '#7c2d12', // orange-900 (not used in Academic but required by interface)
  primary: '#7c2d12', // orange-900 (header border, section borders) - WCAG AA: 8.24:1 on white
  primaryDark: '#431407', // orange-950 (darker accents)
  primaryLight: '#c2410c', // orange-700 (lighter accents)
  primaryLighter: '#ea580c', // orange-600
  accentText: '#7c2d12', // orange-900 (links) - WCAG AA: 8.24:1 on white
  accentTextHover: '#431407', // orange-950 (link hover)
  badgeBg: '#ffedd5', // orange-100 (not used in Academic)
  badgeText: '#431407', // orange-950 (not used in Academic)
  badgeBorder: '#fed7aa', // orange-200 (not used in Academic)
  sectionHeaderText: '#7c2d12', // orange-900
  bulletColor: '#7c2d12', // orange-900 - WCAG AA: 8.24:1 on white
  borderColor: '#7c2d12', // orange-900 (header border, section borders)
};

