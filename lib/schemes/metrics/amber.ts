import { ColorScheme } from '../types';

/**
 * Amber color scheme - Energetic and impactful
 * Metrics template
 */
export const amber: ColorScheme = {
  id: 'amber',
  name: 'Amber',
  description: 'Energetic and impactful',
  sidebarBgFrom: '#b45309', // amber-700 (not used in Metrics but required by interface)
  sidebarBgTo: '#92400e', // amber-800 (not used in Metrics but required by interface)
  primary: '#b45309', // amber-700 (header border, section headers, bullets)
  primaryDark: '#92400e', // amber-800 (skill badges, emphasized text)
  primaryLight: '#f59e0b', // amber-500
  primaryLighter: '#fbbf24', // amber-400
  accentText: '#b45309', // amber-700 (body text) - WCAG AA: 5.02:1 on white
  accentTextHover: '#b45309', // amber-700 (link hover)
  badgeBg: '#fef3c7', // amber-100 (metric highlights, tech badges)
  badgeText: '#92400e', // amber-800 (badge text)
  badgeBorder: '#fde68a', // amber-200 (badge borders)
  sectionHeaderText: '#b45309', // amber-700 (section headers)
  bulletColor: '#b45309', // amber-700 (bullet points)
  borderColor: '#b45309', // amber-700 (header border)
};

