import { ColorScheme } from '../types';

/**
 * Charcoal color scheme - Professional gray tones
 * Consulting template only (default)
 * WCAG AA compliant for all text on white backgrounds
 */
export const charcoal: ColorScheme = {
  id: 'charcoal',
  name: 'Charcoal',
  description: 'Professional gray tones (default)',
  sidebarBgFrom: '#1e293b', // slate-800 (not used in Consulting but required by interface)
  sidebarBgTo: '#0f172a', // slate-900 (not used in Consulting but required by interface)
  primary: '#0f172a', // slate-900 (header border, section borders, strong accents) - WCAG AA: 16.05:1 on white
  primaryDark: '#020617', // slate-950 (hover states)
  primaryLight: '#475569', // slate-600 (lighter borders)
  primaryLighter: '#64748b', // slate-500 (subtle borders) - WCAG AA: 4.6:1 on white
  accentText: '#0f172a', // slate-900 (links)
  accentTextHover: '#020617', // slate-950 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (skill badges)
  badgeText: '#334155', // slate-700 (badge text)
  badgeBorder: '#cbd5e1', // slate-300 (badge borders)
  sectionHeaderText: '#0f172a', // slate-900 (not used differently in Consulting)
  bulletColor: '#0f172a', // slate-900 (bullet points)
  borderColor: '#64748b', // slate-500 (general borders) - WCAG AA: 4.6:1 on white
};

