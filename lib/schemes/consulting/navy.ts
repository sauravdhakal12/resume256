import { ColorScheme } from '../types';

/**
 * Navy color scheme - Classic consulting blue
 * Consulting template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const navy: ColorScheme = {
  id: 'navy',
  name: 'Navy',
  description: 'Classic consulting blue',
  sidebarBgFrom: '#1e3a8a', // blue-900 (not used in Consulting but required by interface)
  sidebarBgTo: '#1e40af', // blue-800 (not used in Consulting but required by interface)
  primary: '#1e3a8a', // blue-900 (header border, section borders, strong accents) - WCAG AA: 10.36:1 on white
  primaryDark: '#1e293b', // slate-800 (hover states - darker)
  primaryLight: '#2563eb', // blue-600 (lighter borders) - WCAG AA: 5.17:1 on white
  primaryLighter: '#1d4ed8', // blue-700 (subtle borders) - WCAG AA: 7.67:1 on white
  accentText: '#1e40af', // blue-800 (links) - WCAG AA: 7.67:1 on white
  accentTextHover: '#1e3a8a', // blue-900 (link hover)
  badgeBg: '#dbeafe', // blue-100 (skill badges)
  badgeText: '#1e3a8a', // blue-900 (badge text)
  badgeBorder: '#93c5fd', // blue-300 (badge borders)
  sectionHeaderText: '#1e3a8a', // blue-900 (not used differently in Consulting)
  bulletColor: '#1e3a8a', // blue-900 (bullet points)
  borderColor: '#2563eb', // blue-600 (general borders) - WCAG AA: 5.14:1 on white
};

