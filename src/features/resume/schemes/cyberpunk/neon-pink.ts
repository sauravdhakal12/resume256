import { ColorScheme } from '../types';

/**
 * Neon Pink color scheme - Classic cyberpunk pink and cyan
 * Cyberpunk template only (default)
 * Inspired by cyberpunk aesthetics with vibrant neon pink and cyan
 */
export const neonPink: ColorScheme = {
  id: 'neon-pink',
  name: 'Neon Pink',
  description: 'Classic pink and cyan (default)',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#d946ef', // fuchsia-500
  sidebarBgTo: '#c026d3', // fuchsia-600
  primary: '#06b6d4', // cyan-500 (main accent)
  primaryDark: '#0891b2', // cyan-600
  primaryLight: '#22d3ee', // cyan-400
  primaryLighter: '#67e8f9', // cyan-300
  accentText: '#06b6d4', // cyan-500
  accentTextHover: '#0891b2', // cyan-600
  badgeBg: '#cffafe', // cyan-100
  badgeText: '#164e63', // cyan-900
  badgeBorder: '#a5f3fc', // cyan-200
  sectionHeaderText: '#06b6d4', // cyan-500
  bulletColor: '#06b6d4', // cyan-500
  borderColor: '#06b6d4', // cyan-500
  
  // Cyberpunk template specific colors
  // Header section
  headerGradientStart: '#06b6d4', // cyan-500 (header border)
  headerGradientMid: '#d946ef', // fuchsia-500
  headerGradientEnd: '#06b6d4', // cyan-500
  
  // Section borders and accents
  accent1: '#06b6d4', // cyan-500 (summary, experience, education)
  accent1Dark: '#22d3ee', // cyan-400
  accent2: '#d946ef', // fuchsia-500 (skills, projects)
  accent2Dark: '#e879f9', // fuchsia-400
  accent3: '#ec4899', // pink-500 (secondary accent)
  accent3Dark: '#f472b6', // pink-400
  accent4: '#c026d3', // fuchsia-600 (tertiary accent)
  accent4Dark: '#d946ef', // fuchsia-500
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#020617', // slate-950 (technical skills)
  skillBadge1Text: '#22d3ee', // cyan-400
  skillBadge1Border: '#06b6d480', // cyan-500/50
  skillBadge2Bg: '#020617', // slate-950 (languages)
  skillBadge2Text: '#e879f9', // fuchsia-400
  skillBadge2Border: '#d946ef80', // fuchsia-500/50
  skillBadge3Bg: '#020617', // slate-950 (frameworks)
  skillBadge3Text: '#22d3ee', // cyan-400
  skillBadge3Border: '#06b6d480', // cyan-500/50
  skillBadge4Bg: '#020617', // slate-950 (tools)
  skillBadge4Text: '#e879f9', // fuchsia-400
  skillBadge4Border: '#d946ef80', // fuchsia-500/50
};

