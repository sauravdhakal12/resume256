import { ColorScheme } from '../types';

/**
 * Synthwave color scheme - 80s retro synthwave
 * Cyberpunk template only
 * Inspired by 80s synthwave aesthetics with purple, pink, and blue
 */
export const synthwave: ColorScheme = {
  id: 'synthwave',
  name: 'Synthwave',
  description: '80s retro purple and pink',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#a855f7', // purple-500
  sidebarBgTo: '#9333ea', // purple-600
  primary: '#ec4899', // pink-500 (main accent)
  primaryDark: '#db2777', // pink-600
  primaryLight: '#f472b6', // pink-400
  primaryLighter: '#f9a8d4', // pink-300
  accentText: '#ec4899', // pink-500
  accentTextHover: '#db2777', // pink-600
  badgeBg: '#fce7f3', // pink-100
  badgeText: '#831843', // pink-900
  badgeBorder: '#fbcfe8', // pink-200
  sectionHeaderText: '#ec4899', // pink-500
  bulletColor: '#ec4899', // pink-500
  borderColor: '#ec4899', // pink-500
  
  // Cyberpunk template specific colors
  // Header section
  headerGradientStart: '#ec4899', // pink-500 (header border)
  headerGradientMid: '#a855f7', // purple-500
  headerGradientEnd: '#ec4899', // pink-500
  
  // Section borders and accents
  accent1: '#ec4899', // pink-500 (summary, experience, education)
  accent1Dark: '#f472b6', // pink-400
  accent2: '#c084fc', // purple-400 (skills, projects) - lightened for WCAG AA compliance
  accent2Dark: '#d8b4fe', // purple-300
  accent3: '#d946ef', // fuchsia-500 (secondary accent)
  accent3Dark: '#e879f9', // fuchsia-400
  accent4: '#9333ea', // purple-600 (tertiary accent)
  accent4Dark: '#a855f7', // purple-500
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#020617', // slate-950 (technical skills)
  skillBadge1Text: '#f472b6', // pink-400
  skillBadge1Border: '#ec489980', // pink-500/50
  skillBadge2Bg: '#020617', // slate-950 (languages)
  skillBadge2Text: '#c084fc', // purple-400
  skillBadge2Border: '#a855f780', // purple-500/50
  skillBadge3Bg: '#020617', // slate-950 (frameworks)
  skillBadge3Text: '#f472b6', // pink-400
  skillBadge3Border: '#ec489980', // pink-500/50
  skillBadge4Bg: '#020617', // slate-950 (tools)
  skillBadge4Text: '#e879f9', // fuchsia-400
  skillBadge4Border: '#d946ef80', // fuchsia-500/50
};

