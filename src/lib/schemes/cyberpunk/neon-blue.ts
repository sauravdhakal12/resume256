import { ColorScheme } from '../types';

/**
 * Neon Blue color scheme - Electric blue cyberpunk
 * Cyberpunk template only
 * Inspired by electric blue neon lights
 */
export const neonBlue: ColorScheme = {
  id: 'neon-blue',
  name: 'Neon Blue',
  description: 'Electric blue and cyan',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#3b82f6', // blue-500
  sidebarBgTo: '#2563eb', // blue-600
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
  headerGradientMid: '#3b82f6', // blue-500
  headerGradientEnd: '#06b6d4', // cyan-500
  
  // Section borders and accents
  accent1: '#06b6d4', // cyan-500 (summary, experience, education)
  accent1Dark: '#22d3ee', // cyan-400
  accent2: '#3b82f6', // blue-500 (skills, projects)
  accent2Dark: '#60a5fa', // blue-400
  accent3: '#0ea5e9', // sky-500 (secondary accent)
  accent3Dark: '#38bdf8', // sky-400
  accent4: '#2563eb', // blue-600 (tertiary accent)
  accent4Dark: '#3b82f6', // blue-500
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#020617', // slate-950 (technical skills)
  skillBadge1Text: '#22d3ee', // cyan-400
  skillBadge1Border: '#06b6d480', // cyan-500/50
  skillBadge2Bg: '#020617', // slate-950 (languages)
  skillBadge2Text: '#60a5fa', // blue-400
  skillBadge2Border: '#3b82f680', // blue-500/50
  skillBadge3Bg: '#020617', // slate-950 (frameworks)
  skillBadge3Text: '#22d3ee', // cyan-400
  skillBadge3Border: '#06b6d480', // cyan-500/50
  skillBadge4Bg: '#020617', // slate-950 (tools)
  skillBadge4Text: '#38bdf8', // sky-400
  skillBadge4Border: '#0ea5e980', // sky-500/50
};

