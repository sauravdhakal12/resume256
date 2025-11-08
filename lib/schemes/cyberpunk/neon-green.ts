import { ColorScheme } from '../types';

/**
 * Neon Green color scheme - Toxic green cyberpunk
 * Cyberpunk template only
 * Inspired by toxic green neon lights and radioactive aesthetics
 */
export const neonGreen: ColorScheme = {
  id: 'neon-green',
  name: 'Neon Green',
  description: 'Toxic green and lime',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#84cc16', // lime-500
  sidebarBgTo: '#65a30d', // lime-600
  primary: '#22c55e', // green-500 (main accent)
  primaryDark: '#16a34a', // green-600
  primaryLight: '#4ade80', // green-400
  primaryLighter: '#86efac', // green-300
  accentText: '#22c55e', // green-500
  accentTextHover: '#16a34a', // green-600
  badgeBg: '#dcfce7', // green-100
  badgeText: '#14532d', // green-900
  badgeBorder: '#bbf7d0', // green-200
  sectionHeaderText: '#22c55e', // green-500
  bulletColor: '#22c55e', // green-500
  borderColor: '#22c55e', // green-500
  
  // Cyberpunk template specific colors
  // Header section
  headerGradientStart: '#22c55e', // green-500 (header border)
  headerGradientMid: '#84cc16', // lime-500
  headerGradientEnd: '#22c55e', // green-500
  
  // Section borders and accents
  accent1: '#22c55e', // green-500 (summary, experience, education)
  accent1Dark: '#4ade80', // green-400
  accent2: '#84cc16', // lime-500 (skills, projects)
  accent2Dark: '#a3e635', // lime-400
  accent3: '#10b981', // emerald-500 (secondary accent)
  accent3Dark: '#34d399', // emerald-400
  accent4: '#65a30d', // lime-600 (tertiary accent)
  accent4Dark: '#84cc16', // lime-500
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#020617', // slate-950 (technical skills)
  skillBadge1Text: '#4ade80', // green-400
  skillBadge1Border: '#22c55e80', // green-500/50
  skillBadge2Bg: '#020617', // slate-950 (languages)
  skillBadge2Text: '#a3e635', // lime-400
  skillBadge2Border: '#84cc1680', // lime-500/50
  skillBadge3Bg: '#020617', // slate-950 (frameworks)
  skillBadge3Text: '#4ade80', // green-400
  skillBadge3Border: '#22c55e80', // green-500/50
  skillBadge4Bg: '#020617', // slate-950 (tools)
  skillBadge4Text: '#34d399', // emerald-400
  skillBadge4Border: '#10b98180', // emerald-500/50
};

