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
  sidebarBgFrom: '#15803d', // green-700
  sidebarBgTo: '#047857', // emerald-700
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
  headerGradientStart: '#15803d', // green-700
  headerGradientMid: '#059669', // emerald-600
  headerGradientEnd: '#0d9488', // teal-600
  
  // Section colors
  accent1: '#15803d', // green-700 (Summary)
  accent1Dark: '#166534', // green-800
  accent2: '#059669', // emerald-600 (Skills)
  accent2Dark: '#047857', // emerald-700
  accent3: '#0d9488', // teal-600 (Experience)
  accent3Dark: '#0f766e', // teal-700
  accent4: '#059669', // emerald-600 (Projects)
  accent4Dark: '#047857', // emerald-700
  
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

