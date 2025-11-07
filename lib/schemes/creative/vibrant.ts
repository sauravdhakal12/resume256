import { ColorScheme } from '../types';

/**
 * Vibrant color scheme - Purple, pink, and orange
 * Creative template only (default)
 * Maintains the original creative template aesthetic
 */
export const vibrant: ColorScheme = {
  id: 'vibrant',
  name: 'Vibrant',
  description: 'Purple, pink, and orange (default)',
  
  // Standard properties (for compatibility)
  sidebarBgFrom: '#7e22ce', // purple-700
  sidebarBgTo: '#ea580c', // orange-600
  primary: '#db2777', // pink-600
  primaryDark: '#be185d', // pink-700
  primaryLight: '#ec4899', // pink-500
  primaryLighter: '#f9a8d4', // pink-300
  accentText: '#7e22ce', // purple-700
  accentTextHover: '#6b21a8', // purple-800
  badgeBg: '#fae8ff', // purple-100
  badgeText: '#581c87', // purple-900
  badgeBorder: '#e9d5ff', // purple-200
  sectionHeaderText: '#db2777', // pink-600
  bulletColor: '#7e22ce', // purple-700
  borderColor: '#7e22ce', // purple-700
  
  // Creative template specific colors
  // Header gradient
  headerGradientStart: '#7e22ce', // purple-700
  headerGradientMid: '#db2777', // pink-600
  headerGradientEnd: '#ea580c', // orange-600
  
  // Section colors
  accent1: '#7e22ce', // purple-700 (Summary)
  accent1Dark: '#6b21a8', // purple-800
  accent2: '#db2777', // pink-600 (Skills)
  accent2Dark: '#be185d', // pink-700
  accent3: '#ea580c', // orange-600 (Experience)
  accent3Dark: '#c2410c', // orange-700
  accent4: '#db2777', // pink-600 (Projects)
  accent4Dark: '#be185d', // pink-700
  
  // Skill badge colors
  skillBadge1Bg: '#fae8ff', // purple-100 (Technical)
  skillBadge1Text: '#581c87', // purple-900
  skillBadge1Border: '#e9d5ff', // purple-200
  skillBadge2Bg: '#fce7f3', // pink-100 (Languages)
  skillBadge2Text: '#831843', // pink-900
  skillBadge2Border: '#fbcfe8', // pink-200
  skillBadge3Bg: '#fef3c7', // amber-100 (Frameworks)
  skillBadge3Text: '#78350f', // amber-900
  skillBadge3Border: '#fde68a', // amber-200
  skillBadge4Bg: '#dbeafe', // blue-100 (Tools)
  skillBadge4Text: '#1e3a8a', // blue-900
  skillBadge4Border: '#bfdbfe', // blue-200
};

