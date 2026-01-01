import { ColorScheme } from '../types';

/**
 * Emerald color scheme - Growth and success-oriented
 * Metrics template
 */
export const emerald: ColorScheme = {
  id: 'emerald',
  name: 'Emerald',
  description: 'Growth and success-oriented',
  sidebarBgFrom: '#047857', // emerald-700 (not used in Metrics but required by interface)
  sidebarBgTo: '#065f46', // emerald-800 (not used in Metrics but required by interface)
  primary: '#047857', // emerald-700 (header border, section headers, bullets)
  primaryDark: '#065f46', // emerald-800 (skill badges, emphasized text)
  primaryLight: '#10b981', // emerald-500
  primaryLighter: '#34d399', // emerald-400
  accentText: '#047857', // emerald-700 (body text) - WCAG AA: 5.5:1 on white
  accentTextHover: '#047857', // emerald-700 (link hover)
  badgeBg: '#d1fae5', // emerald-100 (metric highlights, tech badges)
  badgeText: '#047857', // emerald-700 (badge text)
  badgeBorder: '#a7f3d0', // emerald-200 (badge borders)
  sectionHeaderText: '#047857', // emerald-700 (section headers)
  bulletColor: '#047857', // emerald-700 (bullet points)
  borderColor: '#047857', // emerald-700 (header border)
};

