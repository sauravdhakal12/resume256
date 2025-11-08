import { ColorScheme } from '../types';

/**
 * Cyberpunk color scheme - Neon pink/purple/cyan theme
 * Technical template only
 * Inspired by cyberpunk aesthetics with vibrant neon colors
 */
export const cyberpunk: ColorScheme = {
  id: 'cyberpunk',
  name: 'Cyberpunk',
  description: 'Neon pink and purple',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#d946ef', // fuchsia-500
  sidebarBgTo: '#c026d3', // fuchsia-600
  primary: '#d946ef', // fuchsia-500
  primaryDark: '#c026d3', // fuchsia-600
  primaryLight: '#e879f9', // fuchsia-400
  primaryLighter: '#f0abfc', // fuchsia-300
  accentText: '#d946ef', // fuchsia-500
  accentTextHover: '#c026d3', // fuchsia-600
  badgeBg: '#fae8ff', // fuchsia-100
  badgeText: '#86198f', // fuchsia-800
  badgeBorder: '#f5d0fe', // fuchsia-200
  sectionHeaderText: '#d946ef', // fuchsia-500
  bulletColor: '#d946ef', // fuchsia-500
  borderColor: '#d946ef', // fuchsia-500
  
  // Technical template specific colors
  // Header section
  headerGradientStart: '#d946ef', // fuchsia-500 (header border)
  headerGradientMid: '#e879f9', // fuchsia-400
  headerGradientEnd: '#d946ef', // fuchsia-500
  
  // Section borders and accents
  accent1: '#06b6d4', // cyan-500 (summary)
  accent1Dark: '#0891b2', // cyan-600
  accent2: '#c084fc', // purple-400 (skills) - WCAG AA: 6.73:1 on slate-900
  accent2Dark: '#c084fc', // purple-400 (skills header) - WCAG AA: 6.73:1 on slate-900
  accent3: '#ec4899', // pink-500 (experience)
  accent3Dark: '#f472b6', // pink-400 (experience header) - WCAG AA: 5.50:1 on slate-900
  accent4: '#d946ef', // fuchsia-500 (projects)
  accent4Dark: '#e879f9', // fuchsia-400 (projects header) - WCAG AA: 5.93:1 on slate-900
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#1e293b', // slate-800 (technical skills)
  skillBadge1Text: '#e879f9', // fuchsia-400
  skillBadge1Border: '#d946ef66', // fuchsia-500/40
  skillBadge2Bg: '#1e293b', // slate-800 (languages)
  skillBadge2Text: '#22d3ee', // cyan-400
  skillBadge2Border: '#06b6d466', // cyan-500/40
  skillBadge3Bg: '#1e293b', // slate-800 (frameworks)
  skillBadge3Text: '#c084fc', // purple-400
  skillBadge3Border: '#a855f766', // purple-500/40
  skillBadge4Bg: '#1e293b', // slate-800 (tools)
  skillBadge4Text: '#f472b6', // pink-400
  skillBadge4Border: '#ec489966', // pink-500/40
};

