import { ColorScheme } from '../types';

/**
 * Forest color scheme - Professional deep green
 * Consulting template only
 * WCAG AA compliant for all text on white backgrounds
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Professional deep green',
  sidebarBgFrom: '#14532d', // green-900 (not used in Consulting but required by interface)
  sidebarBgTo: '#166534', // green-800 (not used in Consulting but required by interface)
  primary: '#14532d', // green-900 (header border, section borders, strong accents) - WCAG AA: 10.77:1 on white
  primaryDark: '#052e16', // green-950 (hover states)
  primaryLight: '#15803d', // green-700 (lighter borders) - WCAG AA: 5.02:1 on white
  primaryLighter: '#15803d', // green-700 (subtle borders) - WCAG AA: 5.02:1 on white
  accentText: '#166534', // green-800 (links) - WCAG AA: 7.84:1 on white
  accentTextHover: '#14532d', // green-900 (link hover)
  badgeBg: '#dcfce7', // green-100 (skill badges)
  badgeText: '#14532d', // green-900 (badge text)
  badgeBorder: '#86efac', // green-300 (badge borders)
  sectionHeaderText: '#14532d', // green-900 (not used differently in Consulting)
  bulletColor: '#14532d', // green-900 (bullet points)
  borderColor: '#15803d', // green-700 (general borders) - WCAG AA: 5.02:1 on white
};

