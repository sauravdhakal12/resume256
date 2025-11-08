import { ColorScheme } from '../types';

/**
 * Matrix color scheme - Classic green terminal theme
 * Technical template only (default)
 * Inspired by The Matrix with emerald/green accents
 */
export const matrix: ColorScheme = {
  id: 'matrix',
  name: 'Matrix',
  description: 'Classic green terminal (default)',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#059669', // emerald-600
  sidebarBgTo: '#047857', // emerald-700
  primary: '#10b981', // emerald-500
  primaryDark: '#059669', // emerald-600
  primaryLight: '#34d399', // emerald-400
  primaryLighter: '#6ee7b7', // emerald-300
  accentText: '#10b981', // emerald-500
  accentTextHover: '#059669', // emerald-600
  badgeBg: '#d1fae5', // emerald-100
  badgeText: '#065f46', // emerald-800
  badgeBorder: '#a7f3d0', // emerald-200
  sectionHeaderText: '#10b981', // emerald-500
  bulletColor: '#10b981', // emerald-500
  borderColor: '#10b981', // emerald-500
  
  // Technical template specific colors
  // Header section
  headerGradientStart: '#10b981', // emerald-500 (header border)
  headerGradientMid: '#34d399', // emerald-400
  headerGradientEnd: '#10b981', // emerald-500
  
  // Section borders and accents
  accent1: '#06b6d4', // cyan-500 (summary)
  accent1Dark: '#0891b2', // cyan-600
  accent2: '#a78bfa', // violet-400 (skills) - WCAG AA: 6.54:1 on slate-900
  accent2Dark: '#a78bfa', // violet-400 (skills header) - WCAG AA: 6.54:1 on slate-900
  accent3: '#f97316', // orange-500 (experience)
  accent3Dark: '#ea580c', // orange-600
  accent4: '#d946ef', // fuchsia-500 (projects)
  accent4Dark: '#e879f9', // fuchsia-400 (projects header) - WCAG AA: 5.93:1 on slate-900
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#1e293b', // slate-800 (technical skills)
  skillBadge1Text: '#34d399', // emerald-400
  skillBadge1Border: '#10b98166', // emerald-500/40
  skillBadge2Bg: '#1e293b', // slate-800 (languages)
  skillBadge2Text: '#38bdf8', // sky-400
  skillBadge2Border: '#0ea5e966', // sky-500/40
  skillBadge3Bg: '#1e293b', // slate-800 (frameworks)
  skillBadge3Text: '#a78bfa', // violet-400
  skillBadge3Border: '#8b5cf666', // violet-500/40
  skillBadge4Bg: '#1e293b', // slate-800 (tools)
  skillBadge4Text: '#22d3ee', // cyan-400
  skillBadge4Border: '#06b6d466', // cyan-500/40
};

