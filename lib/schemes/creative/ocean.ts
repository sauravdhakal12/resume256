import { ColorScheme } from '../types';

/**
 * Ocean color scheme - Blues, cyans, and teals
 * Creative template only
 * Cool and refreshing color palette
 */
export const ocean: ColorScheme = {
  id: 'ocean',
  name: 'Ocean',
  description: 'Blues, cyans, and teals',
  
  // Standard properties (for compatibility)
  sidebarBgFrom: '#0369a1', // sky-700
  sidebarBgTo: '#0f766e', // teal-700 - WCAG AA: 5.47:1 with white text
  primary: '#0e7490', // cyan-700
  primaryDark: '#155e75', // cyan-800
  primaryLight: '#06b6d4', // cyan-500
  primaryLighter: '#67e8f9', // cyan-300
  accentText: '#0369a1', // sky-700
  accentTextHover: '#075985', // sky-800
  badgeBg: '#e0f2fe', // sky-100
  badgeText: '#0c4a6e', // sky-900
  badgeBorder: '#bae6fd', // sky-200
  sectionHeaderText: '#0e7490', // cyan-700
  bulletColor: '#0369a1', // sky-700
  borderColor: '#0369a1', // sky-700
  
  // Creative template specific colors
  // Header gradient
  headerGradientStart: '#0369a1', // sky-700 - WCAG AA: 5.93:1 with white text
  headerGradientMid: '#0e7490', // cyan-700 - WCAG AA: 5.36:1 with white text
  headerGradientEnd: '#0f766e', // teal-700 - WCAG AA: 5.47:1 with white text
  
  // Section colors
  accent1: '#0369a1', // sky-700 (Summary) - WCAG AA: 5.93:1 on white
  accent1Dark: '#075985', // sky-800 - WCAG AA: 7.55:1 on white
  accent2: '#0e7490', // cyan-700 (Skills) - WCAG AA: 5.36:1 on white
  accent2Dark: '#155e75', // cyan-800 - WCAG AA: 7.29:1 on white
  accent3: '#0f766e', // teal-700 (Experience) - WCAG AA: 5.47:1 on white
  accent3Dark: '#0f766e', // teal-700 - WCAG AA: 5.47:1 on white
  accent4: '#0e7490', // cyan-700 (Projects) - WCAG AA: 5.36:1 on white
  accent4Dark: '#155e75', // cyan-800 - WCAG AA: 7.29:1 on white
  
  // Skill badge colors
  skillBadge1Bg: '#e0f2fe', // sky-100 (Technical)
  skillBadge1Text: '#0c4a6e', // sky-900
  skillBadge1Border: '#bae6fd', // sky-200
  skillBadge2Bg: '#cffafe', // cyan-100 (Languages)
  skillBadge2Text: '#164e63', // cyan-900
  skillBadge2Border: '#a5f3fc', // cyan-200
  skillBadge3Bg: '#ccfbf1', // teal-100 (Frameworks)
  skillBadge3Text: '#134e4a', // teal-900
  skillBadge3Border: '#99f6e4', // teal-200
  skillBadge4Bg: '#dbeafe', // blue-100 (Tools)
  skillBadge4Text: '#1e3a8a', // blue-900
  skillBadge4Border: '#bfdbfe', // blue-200
};

