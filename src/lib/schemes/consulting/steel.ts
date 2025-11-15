import { ColorScheme } from '../types';

/**
 * Steel color scheme - Modern blue-gray
 * Consulting template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const steel: ColorScheme = {
  id: 'steel',
  name: 'Steel',
  description: 'Modern blue-gray',
  sidebarBgFrom: '#0c4a6e', // sky-900 (not used in Consulting but required by interface)
  sidebarBgTo: '#075985', // sky-800 (not used in Consulting but required by interface)
  primary: '#0c4a6e', // sky-900 (header border, section borders, strong accents) - WCAG AA: 9.48:1 on white
  primaryDark: '#082f49', // sky-950 (hover states)
  primaryLight: '#0369a1', // sky-700 (lighter borders) - WCAG AA: 5.93:1 on white
  primaryLighter: '#0369a1', // sky-700 (subtle borders) - WCAG AA: 5.93:1 on white
  accentText: '#075985', // sky-800 (links) - WCAG AA: 7.03:1 on white
  accentTextHover: '#0c4a6e', // sky-900 (link hover)
  badgeBg: '#e0f2fe', // sky-100 (skill badges)
  badgeText: '#0c4a6e', // sky-900 (badge text)
  badgeBorder: '#7dd3fc', // sky-300 (badge borders)
  sectionHeaderText: '#0c4a6e', // sky-900 (not used differently in Consulting)
  bulletColor: '#0c4a6e', // sky-900 (bullet points)
  borderColor: '#0369a1', // sky-700 (general borders) - WCAG AA: 6.29:1 on white
};

