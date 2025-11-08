import { ColorScheme } from '../types';

/**
 * Fire color scheme - Warm orange, red, and yellow theme
 * Technical template only
 * Inspired by fire with warm orange and red accents
 */
export const fire: ColorScheme = {
  id: 'fire',
  name: 'Fire',
  description: 'Warm orange and red',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#f97316', // orange-500
  sidebarBgTo: '#ea580c', // orange-600
  primary: '#f97316', // orange-500
  primaryDark: '#ea580c', // orange-600
  primaryLight: '#fb923c', // orange-400
  primaryLighter: '#fdba74', // orange-300
  accentText: '#f97316', // orange-500
  accentTextHover: '#ea580c', // orange-600
  badgeBg: '#ffedd5', // orange-100
  badgeText: '#9a3412', // orange-800
  badgeBorder: '#fed7aa', // orange-200
  sectionHeaderText: '#f97316', // orange-500
  bulletColor: '#f97316', // orange-500
  borderColor: '#f97316', // orange-500
  
  // Technical template specific colors
  // Header section
  headerGradientStart: '#f97316', // orange-500 (header border)
  headerGradientMid: '#fb923c', // orange-400
  headerGradientEnd: '#f97316', // orange-500
  
  // Section borders and accents
  accent1: '#eab308', // yellow-500 (summary)
  accent1Dark: '#ca8a04', // yellow-600
  accent2: '#f59e0b', // amber-500 (skills)
  accent2Dark: '#d97706', // amber-600
  accent3: '#f97316', // orange-500 (experience)
  accent3Dark: '#ea580c', // orange-600
  accent4: '#ef4444', // red-500 (projects) - WCAG AA: 4.73:1 on slate-900
  accent4Dark: '#f87171', // red-400 (projects header) - WCAG AA: 5.28:1 on slate-900
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#1e293b', // slate-800 (technical skills)
  skillBadge1Text: '#fb923c', // orange-400
  skillBadge1Border: '#f9731666', // orange-500/40
  skillBadge2Bg: '#1e293b', // slate-800 (languages)
  skillBadge2Text: '#facc15', // yellow-400
  skillBadge2Border: '#eab30866', // yellow-500/40
  skillBadge3Bg: '#1e293b', // slate-800 (frameworks)
  skillBadge3Text: '#fbbf24', // amber-400
  skillBadge3Border: '#f59e0b66', // amber-500/40
  skillBadge4Bg: '#1e293b', // slate-800 (tools)
  skillBadge4Text: '#f87171', // red-400
  skillBadge4Border: '#ef444466', // red-500/40
};

