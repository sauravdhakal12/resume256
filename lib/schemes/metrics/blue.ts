import { ColorScheme } from '../types';

/**
 * Blue color scheme - Corporate and trustworthy
 * Metrics template
 */
export const blue: ColorScheme = {
  id: 'blue',
  name: 'Blue',
  description: 'Corporate and trustworthy',
  sidebarBgFrom: '#1e40af', // blue-800 (not used in Metrics but required by interface)
  sidebarBgTo: '#1e3a8a', // blue-900 (not used in Metrics but required by interface)
  primary: '#1e40af', // blue-800 (header border, section headers, bullets)
  primaryDark: '#1e3a8a', // blue-900 (skill badges, emphasized text)
  primaryLight: '#3b82f6', // blue-500
  primaryLighter: '#60a5fa', // blue-400
  accentText: '#1d4ed8', // blue-700 (body text)
  accentTextHover: '#1e40af', // blue-800 (link hover)
  badgeBg: '#dbeafe', // blue-100 (metric highlights, tech badges)
  badgeText: '#1e40af', // blue-800 (badge text)
  badgeBorder: '#bfdbfe', // blue-200 (badge borders)
  sectionHeaderText: '#1e40af', // blue-800 (section headers)
  bulletColor: '#1e40af', // blue-800 (bullet points)
  borderColor: '#1e40af', // blue-800 (header border)
};

