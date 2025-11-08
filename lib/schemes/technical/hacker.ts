import { ColorScheme } from '../types';

/**
 * Hacker color scheme - Classic lime green terminal
 * Technical template only
 * Inspired by classic hacker terminals with bright lime green
 */
export const hacker: ColorScheme = {
  id: 'hacker',
  name: 'Hacker',
  description: 'Classic lime green terminal',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#84cc16', // lime-500
  sidebarBgTo: '#65a30d', // lime-600
  primary: '#84cc16', // lime-500
  primaryDark: '#65a30d', // lime-600
  primaryLight: '#a3e635', // lime-400
  primaryLighter: '#bef264', // lime-300
  accentText: '#84cc16', // lime-500
  accentTextHover: '#65a30d', // lime-600
  badgeBg: '#ecfccb', // lime-100
  badgeText: '#3f6212', // lime-800
  badgeBorder: '#d9f99d', // lime-200
  sectionHeaderText: '#84cc16', // lime-500
  bulletColor: '#84cc16', // lime-500
  borderColor: '#84cc16', // lime-500
  
  // Technical template specific colors
  // Header section
  headerGradientStart: '#84cc16', // lime-500 (header border)
  headerGradientMid: '#a3e635', // lime-400
  headerGradientEnd: '#84cc16', // lime-500
  
  // Section borders and accents
  accent1: '#22c55e', // green-500 (summary)
  accent1Dark: '#16a34a', // green-600
  accent2: '#eab308', // yellow-500 (skills)
  accent2Dark: '#ca8a04', // yellow-600
  accent3: '#84cc16', // lime-500 (experience)
  accent3Dark: '#65a30d', // lime-600
  accent4: '#10b981', // emerald-500 (projects)
  accent4Dark: '#059669', // emerald-600
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#1e293b', // slate-800 (technical skills)
  skillBadge1Text: '#a3e635', // lime-400
  skillBadge1Border: '#84cc1666', // lime-500/40
  skillBadge2Bg: '#1e293b', // slate-800 (languages)
  skillBadge2Text: '#4ade80', // green-400
  skillBadge2Border: '#22c55e66', // green-500/40
  skillBadge3Bg: '#1e293b', // slate-800 (frameworks)
  skillBadge3Text: '#facc15', // yellow-400
  skillBadge3Border: '#eab30866', // yellow-500/40
  skillBadge4Bg: '#1e293b', // slate-800 (tools)
  skillBadge4Text: '#34d399', // emerald-400
  skillBadge4Border: '#10b98166', // emerald-500/40
};

