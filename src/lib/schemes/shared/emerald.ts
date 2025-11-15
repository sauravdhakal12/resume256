import { ColorScheme } from '../types';

/**
 * Emerald color scheme - Fresh and modern green
 * Shared base with template-specific variants for contrast requirements
 */

const EMERALD_BASE = {
  id: 'emerald',
  name: 'Emerald',
  primary: '#047857', // emerald-700 (WCAG AA compliant on white: 5.50:1)
  primaryDark: '#047857', // emerald-700
  accentTextHover: '#065f46', // emerald-800
  badgeBg: '#d1fae5', // emerald-100
  badgeText: '#064e3b', // emerald-900
  badgeBorder: '#a7f3d0', // emerald-200
};

/**
 * Emerald scheme for Professional template
 * Uses darker colors for text on white background
 */
export const emeraldProfessional: ColorScheme = {
  ...EMERALD_BASE,
  description: 'Fresh and modern',
  sidebarBgFrom: '#065f46', // emerald-800
  sidebarBgTo: '#064e3b', // emerald-900
  primaryLight: '#10b981', // emerald-500
  primaryLighter: '#6ee7b7', // emerald-300
  accentText: '#047857', // emerald-700 (links)
  sectionHeaderText: '#059669', // emerald-600 (not used in Professional)
  bulletColor: '#047857', // emerald-700 - WCAG AA: 5.50:1 on white
  borderColor: '#1e293b', // slate-800
};

/**
 * Emerald scheme for Executive template
 * Uses lighter colors for text on dark sidebar (WCAG AA compliant)
 */
export const emeraldExecutive: ColorScheme = {
  ...EMERALD_BASE,
  description: 'Fresh and modern green',
  sidebarBgFrom: '#064e3b', // emerald-900
  sidebarBgTo: '#065f46', // emerald-800
  primaryLight: '#34d399', // emerald-400
  primaryLighter: '#6ee7b7', // emerald-300
  accentText: '#047857', // emerald-700
  sectionHeaderText: '#6ee7b7', // emerald-300 (WCAG AA compliant on both sidebar gradients)
  bulletColor: '#34d399', // emerald-400 (WCAG AA compliant on dark sidebar: 5.06:1)
  borderColor: '#047857', // emerald-700 (WCAG AA compliant on white: 5.50:1)
};

