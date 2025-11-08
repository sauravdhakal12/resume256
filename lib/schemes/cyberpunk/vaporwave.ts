import { ColorScheme } from '../types';

/**
 * Vaporwave color scheme - Dreamy vaporwave aesthetics
 * Cyberpunk template only
 * Inspired by vaporwave aesthetics with pink, purple, and teal
 */
export const vaporwave: ColorScheme = {
  id: 'vaporwave',
  name: 'Vaporwave',
  description: 'Dreamy pink and teal',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#d946ef', // fuchsia-500
  sidebarBgTo: '#c026d3', // fuchsia-600
  primary: '#14b8a6', // teal-500 (main accent)
  primaryDark: '#0d9488', // teal-600
  primaryLight: '#2dd4bf', // teal-400
  primaryLighter: '#5eead4', // teal-300
  accentText: '#14b8a6', // teal-500
  accentTextHover: '#0d9488', // teal-600
  badgeBg: '#ccfbf1', // teal-100
  badgeText: '#134e4a', // teal-900
  badgeBorder: '#99f6e4', // teal-200
  sectionHeaderText: '#14b8a6', // teal-500
  bulletColor: '#14b8a6', // teal-500
  borderColor: '#14b8a6', // teal-500
  
  // Cyberpunk template specific colors
  // Header section
  headerGradientStart: '#14b8a6', // teal-500 (header border)
  headerGradientMid: '#d946ef', // fuchsia-500
  headerGradientEnd: '#14b8a6', // teal-500
  
  // Section borders and accents
  accent1: '#14b8a6', // teal-500 (summary, experience, education)
  accent1Dark: '#2dd4bf', // teal-400
  accent2: '#d946ef', // fuchsia-500 (skills, projects)
  accent2Dark: '#e879f9', // fuchsia-400
  accent3: '#a855f7', // purple-500 (secondary accent)
  accent3Dark: '#c084fc', // purple-400
  accent4: '#c026d3', // fuchsia-600 (tertiary accent)
  accent4Dark: '#d946ef', // fuchsia-500
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#020617', // slate-950 (technical skills)
  skillBadge1Text: '#2dd4bf', // teal-400
  skillBadge1Border: '#14b8a680', // teal-500/50
  skillBadge2Bg: '#020617', // slate-950 (languages)
  skillBadge2Text: '#e879f9', // fuchsia-400
  skillBadge2Border: '#d946ef80', // fuchsia-500/50
  skillBadge3Bg: '#020617', // slate-950 (frameworks)
  skillBadge3Text: '#2dd4bf', // teal-400
  skillBadge3Border: '#14b8a680', // teal-500/50
  skillBadge4Bg: '#020617', // slate-950 (tools)
  skillBadge4Text: '#c084fc', // purple-400
  skillBadge4Border: '#a855f780', // purple-500/50
};

