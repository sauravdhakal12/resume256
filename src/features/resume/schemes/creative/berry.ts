import { ColorScheme } from '../types';

/**
 * Berry color scheme - Purples, magentas, and roses
 * Creative template only
 * Rich and sophisticated color palette
 */
export const berry: ColorScheme = {
  id: 'berry',
  name: 'Berry',
  description: 'Purples, magentas, and roses',
  
  // Standard properties (for compatibility)
  sidebarBgFrom: '#7c3aed', // violet-600 - WCAG AA: 5.71:1 with white text
  sidebarBgTo: '#c026d3', // fuchsia-600 - WCAG AA: 4.71:1 with white text
  primary: '#9333ea', // purple-600 - WCAG AA: 5.38:1 on white
  primaryDark: '#7e22ce', // purple-700
  primaryLight: '#c084fc', // purple-400
  primaryLighter: '#e9d5ff', // purple-200
  accentText: '#7e22ce', // purple-700
  accentTextHover: '#6b21a8', // purple-800
  badgeBg: '#fae8ff', // purple-100
  badgeText: '#581c87', // purple-900
  badgeBorder: '#e9d5ff', // purple-200
  sectionHeaderText: '#a855f7', // purple-500
  bulletColor: '#7c3aed', // violet-600
  borderColor: '#7c3aed', // violet-600
  
  // Creative template specific colors
  // Header gradient
  headerGradientStart: '#7c3aed', // violet-600 - WCAG AA: 5.71:1 with white text
  headerGradientMid: '#9333ea', // purple-600 - WCAG AA: 5.38:1 with white text
  headerGradientEnd: '#c026d3', // fuchsia-600 - WCAG AA: 4.71:1 with white text
  
  // Section colors
  accent1: '#7c3aed', // violet-600 (Summary) - WCAG AA: 5.71:1 on white
  accent1Dark: '#6d28d9', // violet-700 - WCAG AA: 7.09:1 on white
  accent2: '#9333ea', // purple-600 (Skills) - WCAG AA: 5.38:1 on white
  accent2Dark: '#9333ea', // purple-600 - WCAG AA: 5.38:1 on white
  accent3: '#c026d3', // fuchsia-600 (Experience) - WCAG AA: 4.71:1 on white
  accent3Dark: '#a21caf', // fuchsia-700 - WCAG AA: 6.33:1 on white
  accent4: '#9333ea', // purple-600 (Projects) - WCAG AA: 5.38:1 on white
  accent4Dark: '#9333ea', // purple-600 - WCAG AA: 5.38:1 on white
  
  // Skill badge colors
  skillBadge1Bg: '#ede9fe', // violet-100 (Technical)
  skillBadge1Text: '#4c1d95', // violet-900
  skillBadge1Border: '#ddd6fe', // violet-200
  skillBadge2Bg: '#fae8ff', // purple-100 (Languages)
  skillBadge2Text: '#581c87', // purple-900
  skillBadge2Border: '#e9d5ff', // purple-200
  skillBadge3Bg: '#fae8ff', // fuchsia-100
  skillBadge3Text: '#701a75', // fuchsia-900
  skillBadge3Border: '#f5d0fe', // fuchsia-200
  skillBadge4Bg: '#ffe4e6', // rose-100 (Tools)
  skillBadge4Text: '#881337', // rose-900
  skillBadge4Border: '#fecdd3', // rose-200
};

