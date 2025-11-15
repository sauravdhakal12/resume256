import { ColorScheme } from '../types';

/**
 * Forest color scheme - Growth and stability
 * Corporate template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Growth and stability',
  sidebarBgFrom: '#065f46', // emerald-800 (not used in Corporate but required by interface)
  sidebarBgTo: '#064e3b', // emerald-900 (not used in Corporate but required by interface)
  primary: '#064e3b', // emerald-900 (header border, section borders) - WCAG AA: 9.26:1 on white
  primaryDark: '#022c22', // emerald-950 (hover states)
  primaryLight: '#065f46', // emerald-800 (lighter accents)
  primaryLighter: '#047857', // emerald-700 (subtle accents)
  accentText: '#064e3b', // emerald-900 (links, company names)
  accentTextHover: '#022c22', // emerald-950 (link hover)
  badgeBg: '#d1fae5', // emerald-100 (not used in Corporate but required by interface)
  badgeText: '#064e3b', // emerald-900 (not used in Corporate but required by interface)
  badgeBorder: '#6ee7b7', // emerald-300 (not used in Corporate but required by interface)
  sectionHeaderText: '#064e3b', // emerald-900 (section headers)
  bulletColor: '#064e3b', // emerald-900 (bullet points)
  borderColor: '#065f46', // emerald-800 (section borders)
};

