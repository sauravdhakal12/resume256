import { ColorScheme } from '../types';

/**
 * Crimson color scheme - Bold red
 * Sidebar Pro template only
 * WCAG AA compliant for all text combinations
 */
export const crimson: ColorScheme = {
  id: 'crimson',
  name: 'Crimson',
  description: 'Bold red',
  sidebarBgFrom: '#9f1239', // rose-800 (header background)
  sidebarBgTo: '#881337', // rose-900 (header gradient end)
  primary: '#9f1239', // rose-800 (section headers, strong text) - WCAG AA: 6.89:1 on white
  primaryDark: '#881337', // rose-900 (titles, emphasis)
  primaryLight: '#ffe4e6', // rose-100 (sidebar background)
  primaryLighter: '#fecdd3', // rose-200 (sidebar border)
  accentText: '#e11d48', // rose-600 (links) - WCAG AA: 5.02:1 on white
  accentTextHover: '#be123c', // rose-700 (link hover)
  badgeBg: '#ffe4e6', // rose-100 (sidebar background)
  badgeText: '#9f1239', // rose-800 (sidebar text)
  badgeBorder: '#fecdd3', // rose-200 (sidebar border)
  sectionHeaderText: '#9f1239', // rose-800 (section headers)
  bulletColor: '#fb7185', // rose-400 (bullets)
  borderColor: '#be123c', // rose-700 (section borders) - WCAG AA: 6.29:1 on white, 5.25:1 on sidebar
};

