import { ColorScheme } from '../types';

/**
 * Steel color scheme - Modern corporate
 * Corporate template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const steel: ColorScheme = {
  id: 'steel',
  name: 'Steel',
  description: 'Modern corporate',
  sidebarBgFrom: '#0c4a6e', // sky-900 (not used in Corporate but required by interface)
  sidebarBgTo: '#075985', // sky-800 (not used in Corporate but required by interface)
  primary: '#0c4a6e', // sky-900 (header border, section borders) - WCAG AA: 9.48:1 on white
  primaryDark: '#082f49', // sky-950 (hover states)
  primaryLight: '#075985', // sky-800 (lighter accents)
  primaryLighter: '#0369a1', // sky-700 (subtle accents)
  accentText: '#0c4a6e', // sky-900 (links, company names)
  accentTextHover: '#082f49', // sky-950 (link hover)
  badgeBg: '#e0f2fe', // sky-100 (not used in Corporate but required by interface)
  badgeText: '#0c4a6e', // sky-900 (not used in Corporate but required by interface)
  badgeBorder: '#7dd3fc', // sky-300 (not used in Corporate but required by interface)
  sectionHeaderText: '#0c4a6e', // sky-900 (section headers)
  bulletColor: '#0c4a6e', // sky-900 (bullet points)
  borderColor: '#075985', // sky-800 (section borders)
};

