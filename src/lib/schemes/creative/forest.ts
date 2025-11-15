import { ColorScheme } from '../types';

/**
 * Forest color scheme - Greens, emeralds, and limes
 * Creative template only
 * Fresh and natural color palette
 */
export const forest: ColorScheme = {
  id: 'forest',
  name: 'Forest',
  description: 'Greens, emeralds, and limes',
  
  // Standard properties (for compatibility)
  sidebarBgFrom: '#15803d', // green-700 - WCAG AA: 5.02:1 with white text
  sidebarBgTo: '#047857', // emerald-700 - WCAG AA: 5.50:1 with white text
  primary: '#047857', // emerald-700 - WCAG AA: 5.5:1 on white
  primaryDark: '#065f46', // emerald-800
  primaryLight: '#10b981', // emerald-500
  primaryLighter: '#6ee7b7', // emerald-300
  accentText: '#047857', // emerald-700
  accentTextHover: '#065f46', // emerald-800
  badgeBg: '#d1fae5', // emerald-100
  badgeText: '#064e3b', // emerald-900
  badgeBorder: '#a7f3d0', // emerald-200
  sectionHeaderText: '#059669', // emerald-600
  bulletColor: '#15803d', // green-700
  borderColor: '#15803d', // green-700
  
  // Creative template specific colors
  // Header gradient
  headerGradientStart: '#15803d', // green-700 - WCAG AA: 5.02:1 with white text
  headerGradientMid: '#047857', // emerald-700 - WCAG AA: 5.50:1 with white text
  headerGradientEnd: '#0f766e', // teal-700 - WCAG AA: 5.47:1 with white text
  
  // Section colors
  accent1: '#15803d', // green-700 (Summary) - WCAG AA: 5.02:1 on white
  accent1Dark: '#166534', // green-800 - WCAG AA: 7.14:1 on white
  accent2: '#047857', // emerald-700 (Skills) - WCAG AA: 5.50:1 on white
  accent2Dark: '#047857', // emerald-700 - WCAG AA: 5.50:1 on white
  accent3: '#0f766e', // teal-700 (Experience) - WCAG AA: 5.47:1 on white
  accent3Dark: '#0f766e', // teal-700 - WCAG AA: 5.47:1 on white
  accent4: '#047857', // emerald-700 (Projects) - WCAG AA: 5.50:1 on white
  accent4Dark: '#047857', // emerald-700 - WCAG AA: 5.50:1 on white
  
  // Skill badge colors
  skillBadge1Bg: '#dcfce7', // green-100 (Technical)
  skillBadge1Text: '#14532d', // green-900
  skillBadge1Border: '#bbf7d0', // green-200
  skillBadge2Bg: '#d1fae5', // emerald-100 (Languages)
  skillBadge2Text: '#064e3b', // emerald-900
  skillBadge2Border: '#a7f3d0', // emerald-200
  skillBadge3Bg: '#ccfbf1', // teal-100 (Frameworks)
  skillBadge3Text: '#134e4a', // teal-900
  skillBadge3Border: '#99f6e4', // teal-200
  skillBadge4Bg: '#d9f99d', // lime-200 (Tools)
  skillBadge4Text: '#365314', // lime-900
  skillBadge4Border: '#bef264', // lime-300
};

