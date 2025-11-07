import { ColorScheme } from '../types';

/**
 * Purple color scheme - Creative and innovative
 * Metrics template
 */
export const purple: ColorScheme = {
  id: 'purple',
  name: 'Purple',
  description: 'Creative and innovative',
  sidebarBgFrom: '#7e22ce', // purple-700 (not used in Metrics but required by interface)
  sidebarBgTo: '#6b21a8', // purple-800 (not used in Metrics but required by interface)
  primary: '#7e22ce', // purple-700 (header border, section headers, bullets)
  primaryDark: '#6b21a8', // purple-800 (skill badges, emphasized text)
  primaryLight: '#a855f7', // purple-500
  primaryLighter: '#c084fc', // purple-400
  accentText: '#9333ea', // purple-600 (body text)
  accentTextHover: '#7e22ce', // purple-700 (link hover)
  badgeBg: '#f3e8ff', // purple-100 (metric highlights, tech badges)
  badgeText: '#6b21a8', // purple-800 (badge text)
  badgeBorder: '#e9d5ff', // purple-200 (badge borders)
  sectionHeaderText: '#7e22ce', // purple-700 (section headers)
  bulletColor: '#7e22ce', // purple-700 (bullet points)
  borderColor: '#7e22ce', // purple-700 (header border)
};

