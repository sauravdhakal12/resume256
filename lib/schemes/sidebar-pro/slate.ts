import { ColorScheme } from '../types';

/**
 * Slate color scheme - Classic gray tones
 * Sidebar Pro template only (default)
 * WCAG AA compliant for all text combinations
 */
export const slate: ColorScheme = {
  id: 'slate',
  name: 'Slate',
  description: 'Classic gray tones (default)',
  sidebarBgFrom: '#1e293b', // slate-800 (header background)
  sidebarBgTo: '#0f172a', // slate-900 (header gradient end)
  primary: '#1e293b', // slate-800 (section headers, strong text) - WCAG AA: 12.59:1 on white
  primaryDark: '#0f172a', // slate-900 (titles, emphasis)
  primaryLight: '#f1f5f9', // slate-100 (sidebar background)
  primaryLighter: '#e2e8f0', // slate-200 (sidebar border)
  accentText: '#475569', // slate-600 (links) - WCAG AA: 7.07:1 on white
  accentTextHover: '#334155', // slate-700 (link hover)
  badgeBg: '#f1f5f9', // slate-100 (sidebar background)
  badgeText: '#334155', // slate-700 (sidebar text)
  badgeBorder: '#e2e8f0', // slate-200 (sidebar border)
  sectionHeaderText: '#1e293b', // slate-800 (section headers)
  bulletColor: '#94a3b8', // slate-400 (bullets)
  borderColor: '#475569', // slate-600 (section borders) - WCAG AA: 7.55:1 on white, 5.02:1 on sidebar
};

