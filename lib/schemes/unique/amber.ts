import { ColorScheme } from '../types';

/**
 * Amber color scheme - Warm and professional
 * Executive template only (default)
 */
export const amber: ColorScheme = {
  id: 'amber',
  name: 'Amber',
  description: 'Warm and professional (default)',
  sidebarBgFrom: '#1e293b', // slate-800
  sidebarBgTo: '#0f172a', // slate-900
  primary: '#b45309', // amber-700 (WCAG AA compliant on white: 5.02:1)
  primaryDark: '#b45309', // amber-700
  primaryLight: '#fbbf24', // amber-400
  primaryLighter: '#fcd34d', // amber-300
  accentText: '#b45309', // amber-700
  accentTextHover: '#92400e', // amber-800
  badgeBg: '#fef3c7', // amber-100
  badgeText: '#78350f', // amber-900
  badgeBorder: '#fde68a', // amber-200
  sectionHeaderText: '#fbbf24', // amber-400
  bulletColor: '#f59e0b', // amber-500
  borderColor: '#b45309', // amber-700 (WCAG AA compliant on white: 5.02:1)
};

