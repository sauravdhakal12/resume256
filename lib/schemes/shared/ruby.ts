import { ColorScheme } from '../types';

/**
 * Ruby color scheme - Bold and confident red
 * Shared base with template-specific variants for contrast requirements
 */

const RUBY_BASE = {
  id: 'ruby',
  name: 'Ruby',
  sidebarBgFrom: '#881337', // rose-900
  sidebarBgTo: '#9f1239', // rose-800
  primary: '#e11d48', // rose-600
  primaryDark: '#be123c', // rose-700
  primaryLight: '#f43f5e', // rose-500
  primaryLighter: '#fecdd3', // rose-200
  accentTextHover: '#881337', // rose-900
  badgeBg: '#ffe4e6', // rose-100
  badgeText: '#881337', // rose-900
  badgeBorder: '#fecdd3', // rose-200
};

/**
 * Ruby scheme for Professional template
 * Uses darker colors for text on white background
 */
export const rubyProfessional: ColorScheme = {
  ...RUBY_BASE,
  description: 'Bold and confident',
  accentText: '#be123c', // rose-700
  sectionHeaderText: '#e11d48', // rose-600
  bulletColor: '#e11d48', // rose-600
  borderColor: '#1e293b', // slate-800
};

/**
 * Ruby scheme for Executive template
 * Uses lighter colors for text on dark sidebar (WCAG AA compliant)
 */
export const rubyExecutive: ColorScheme = {
  ...RUBY_BASE,
  description: 'Bold and confident red',
  accentText: '#9f1239', // rose-800
  sectionHeaderText: '#fecdd3', // rose-200 (WCAG AA compliant on both sidebar gradients)
  bulletColor: '#fda4af', // rose-300 (WCAG AA compliant on dark sidebar: 5.05:1)
  borderColor: '#e11d48', // rose-600
};

