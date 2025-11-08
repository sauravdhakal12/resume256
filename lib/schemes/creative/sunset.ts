import { ColorScheme } from '../types';

/**
 * Sunset color scheme - Oranges, reds, and yellows
 * Creative template only
 * Warm and energetic color palette
 */
export const sunset: ColorScheme = {
  id: 'sunset',
  name: 'Sunset',
  description: 'Oranges, reds, and yellows',
  
  // Standard properties (for compatibility)
  sidebarBgFrom: '#ea580c', // orange-600
  sidebarBgTo: '#dc2626', // red-600
  primary: '#c2410c', // orange-700 - WCAG AA: 5.17:1 on white
  primaryDark: '#9a3412', // orange-800
  primaryLight: '#fb923c', // orange-400
  primaryLighter: '#fdba74', // orange-300
  accentText: '#c2410c', // orange-700
  accentTextHover: '#9a3412', // orange-800
  badgeBg: '#ffedd5', // orange-100
  badgeText: '#7c2d12', // orange-900
  badgeBorder: '#fed7aa', // orange-200
  sectionHeaderText: '#c2410c', // orange-700 - WCAG AA: 5.17:1 on white
  bulletColor: '#ea580c', // orange-600
  borderColor: '#c2410c', // orange-700 - WCAG AA: 5.17:1 on white
  
  // Creative template specific colors
  // Header gradient
  headerGradientStart: '#ea580c', // orange-600
  headerGradientMid: '#dc2626', // red-600
  headerGradientEnd: '#e11d48', // rose-600
  
  // Section colors
  accent1: '#ea580c', // orange-600 (Summary)
  accent1Dark: '#c2410c', // orange-700
  accent2: '#dc2626', // red-600 (Skills)
  accent2Dark: '#b91c1c', // red-700
  accent3: '#e11d48', // rose-600 (Experience)
  accent3Dark: '#be123c', // rose-700
  accent4: '#dc2626', // red-600 (Projects)
  accent4Dark: '#b91c1c', // red-700
  
  // Skill badge colors
  skillBadge1Bg: '#ffedd5', // orange-100 (Technical)
  skillBadge1Text: '#7c2d12', // orange-900
  skillBadge1Border: '#fed7aa', // orange-200
  skillBadge2Bg: '#fee2e2', // red-100 (Languages)
  skillBadge2Text: '#7f1d1d', // red-900
  skillBadge2Border: '#fecaca', // red-200
  skillBadge3Bg: '#fef3c7', // amber-100 (Frameworks)
  skillBadge3Text: '#78350f', // amber-900
  skillBadge3Border: '#fde68a', // amber-200
  skillBadge4Bg: '#ffe4e6', // rose-100 (Tools)
  skillBadge4Text: '#881337', // rose-900
  skillBadge4Border: '#fecdd3', // rose-200
};

