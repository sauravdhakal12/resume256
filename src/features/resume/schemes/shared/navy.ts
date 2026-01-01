import { ColorScheme } from '../types';

/**
 * Navy color scheme - Classic corporate blue
 * Shared base with template-specific variants for contrast requirements
 */

const NAVY_BASE = {
  id: 'navy',
  name: 'Navy',
  description: 'Classic corporate blue',
  sidebarBgFrom: '#1e3a8a', // blue-900
  sidebarBgTo: '#1e40af', // blue-800
  primary: '#2563eb', // blue-600
  primaryDark: '#1d4ed8', // blue-700
  primaryLight: '#3b82f6', // blue-500
  primaryLighter: '#93c5fd', // blue-300
  accentTextHover: '#1e3a8a', // blue-900
  badgeBg: '#dbeafe', // blue-100
  badgeText: '#1e3a8a', // blue-900
  badgeBorder: '#bfdbfe', // blue-200
};

/**
 * Navy scheme for Professional template
 * Uses darker colors for text on white background
 */
export const navyProfessional: ColorScheme = {
  ...NAVY_BASE,
  accentText: '#1d4ed8', // blue-700
  sectionHeaderText: '#2563eb', // blue-600
  bulletColor: '#2563eb', // blue-600
  borderColor: '#1e293b', // slate-800
};

/**
 * Navy scheme for Executive template
 * Uses lighter colors for text on dark sidebar (WCAG AA compliant)
 */
export const navyExecutive: ColorScheme = {
  ...NAVY_BASE,
  accentText: '#1e40af', // blue-800
  sectionHeaderText: '#93c5fd', // blue-300 (WCAG AA compliant on dark sidebar: 5.76:1)
  bulletColor: '#93c5fd', // blue-300 (WCAG AA compliant on dark sidebar: 5.76:1)
  borderColor: '#2563eb', // blue-600
};

