import { ColorScheme } from '../types';

/**
 * Slate color scheme - Professional and data-focused (default)
 * Metrics template
 */
export const slate: ColorScheme = {
  id: 'slate',
  name: 'Slate',
  description: 'Professional and data-focused (default)',
  sidebarBgFrom: '#1e293b', // slate-800 (not used in Metrics but required by interface)
  sidebarBgTo: '#0f172a', // slate-900 (not used in Metrics but required by interface)
  primary: '#1e293b', // slate-800 (header border, section headers, bullets)
  primaryDark: '#0f172a', // slate-900 (skill badges, emphasized text)
  primaryLight: '#475569', // slate-600
  primaryLighter: '#64748b', // slate-500
  accentText: '#334155', // slate-700 (body text)
  accentTextHover: '#1e293b', // slate-800 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (metric highlights, tech badges)
  badgeText: '#334155', // slate-700 (badge text)
  badgeBorder: '#e2e8f0', // slate-200 (badge borders)
  sectionHeaderText: '#1e293b', // slate-800 (section headers)
  bulletColor: '#1e293b', // slate-800 (bullet points)
  borderColor: '#1e293b', // slate-800 (header border)
};

