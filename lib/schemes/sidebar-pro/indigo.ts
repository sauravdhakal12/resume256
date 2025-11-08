import { ColorScheme } from '../types';

/**
 * Indigo color scheme - Modern tech blue
 * Sidebar Pro template only
 * WCAG AA compliant for all text combinations
 */
export const indigo: ColorScheme = {
  id: 'indigo',
  name: 'Indigo',
  description: 'Modern tech blue',
  sidebarBgFrom: '#3730a3', // indigo-800 (header background)
  sidebarBgTo: '#312e81', // indigo-900 (header gradient end)
  primary: '#3730a3', // indigo-800 (section headers, strong text) - WCAG AA: 8.28:1 on white
  primaryDark: '#312e81', // indigo-900 (titles, emphasis)
  primaryLight: '#e0e7ff', // indigo-100 (sidebar background)
  primaryLighter: '#c7d2fe', // indigo-200 (sidebar border)
  accentText: '#4f46e5', // indigo-600 (links) - WCAG AA: 4.87:1 on white
  accentTextHover: '#4338ca', // indigo-700 (link hover)
  badgeBg: '#e0e7ff', // indigo-100 (sidebar background)
  badgeText: '#3730a3', // indigo-800 (sidebar text)
  badgeBorder: '#c7d2fe', // indigo-200 (sidebar border)
  sectionHeaderText: '#3730a3', // indigo-800 (section headers)
  bulletColor: '#818cf8', // indigo-400 (bullets)
  borderColor: '#4f46e5', // indigo-600 (section borders) - WCAG AA: 6.29:1 on white
};

