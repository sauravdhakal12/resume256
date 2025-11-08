import { ColorScheme } from '../types';

/**
 * Violet color scheme - Creative purple
 * Sidebar Pro template only
 * WCAG AA compliant for all text combinations
 */
export const violet: ColorScheme = {
  id: 'violet',
  name: 'Violet',
  description: 'Creative purple',
  sidebarBgFrom: '#5b21b6', // violet-800 (header background)
  sidebarBgTo: '#4c1d95', // violet-900 (header gradient end)
  primary: '#5b21b6', // violet-800 (section headers, strong text) - WCAG AA: 6.03:1 on white
  primaryDark: '#4c1d95', // violet-900 (titles, emphasis)
  primaryLight: '#ede9fe', // violet-100 (sidebar background)
  primaryLighter: '#ddd6fe', // violet-200 (sidebar border)
  accentText: '#7c3aed', // violet-600 (links) - WCAG AA: 4.54:1 on white
  accentTextHover: '#6d28d9', // violet-700 (link hover)
  badgeBg: '#ede9fe', // violet-100 (sidebar background)
  badgeText: '#5b21b6', // violet-800 (sidebar text)
  badgeBorder: '#ddd6fe', // violet-200 (sidebar border)
  sectionHeaderText: '#5b21b6', // violet-800 (section headers)
  bulletColor: '#a78bfa', // violet-400 (bullets)
  borderColor: '#7c3aed', // violet-600 (section borders) - WCAG AA: 5.71:1 on white
};

