import { ColorScheme } from '../types';

/**
 * Emerald color scheme - Fresh green
 * Sidebar Pro template only
 * WCAG AA compliant for all text combinations
 */
export const emerald: ColorScheme = {
  id: 'emerald',
  name: 'Emerald',
  description: 'Fresh green',
  sidebarBgFrom: '#065f46', // emerald-800 (header background)
  sidebarBgTo: '#064e3b', // emerald-900 (header gradient end)
  primary: '#065f46', // emerald-800 (section headers, strong text) - WCAG AA: 7.84:1 on white
  primaryDark: '#064e3b', // emerald-900 (titles, emphasis)
  primaryLight: '#d1fae5', // emerald-100 (sidebar background)
  primaryLighter: '#a7f3d0', // emerald-200 (sidebar border)
  accentText: '#047857', // emerald-700 (links) - WCAG AA: 5.5:1 on white
  accentTextHover: '#065f46', // emerald-800 (link hover)
  badgeBg: '#d1fae5', // emerald-100 (sidebar background)
  badgeText: '#065f46', // emerald-800 (sidebar text)
  badgeBorder: '#a7f3d0', // emerald-200 (sidebar border)
  sectionHeaderText: '#065f46', // emerald-800 (section headers)
  bulletColor: '#6ee7b7', // emerald-400 (bullets)
  borderColor: '#047857', // emerald-700 (section borders) - WCAG AA: 5.5:1 on white
};

