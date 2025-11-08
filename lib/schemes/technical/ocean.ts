import { ColorScheme } from '../types';

/**
 * Ocean color scheme - Cool blue and teal theme
 * Technical template only
 * Inspired by ocean depths with blue and teal accents
 */
export const ocean: ColorScheme = {
  id: 'ocean',
  name: 'Ocean',
  description: 'Cool blue and teal',
  
  // Base colors (required by interface)
  sidebarBgFrom: '#0ea5e9', // sky-500
  sidebarBgTo: '#0284c7', // sky-600
  primary: '#0ea5e9', // sky-500
  primaryDark: '#0284c7', // sky-600
  primaryLight: '#38bdf8', // sky-400
  primaryLighter: '#7dd3fc', // sky-300
  accentText: '#0ea5e9', // sky-500
  accentTextHover: '#0284c7', // sky-600
  badgeBg: '#e0f2fe', // sky-100
  badgeText: '#075985', // sky-800
  badgeBorder: '#bae6fd', // sky-200
  sectionHeaderText: '#0ea5e9', // sky-500
  bulletColor: '#0ea5e9', // sky-500
  borderColor: '#0ea5e9', // sky-500
  
  // Technical template specific colors
  // Header section
  headerGradientStart: '#0ea5e9', // sky-500 (header border)
  headerGradientMid: '#38bdf8', // sky-400
  headerGradientEnd: '#0ea5e9', // sky-500
  
  // Section borders and accents
  accent1: '#06b6d4', // cyan-500 (summary)
  accent1Dark: '#0891b2', // cyan-600
  accent2: '#3b82f6', // blue-500 (skills) - WCAG AA: 4.83:1 on slate-900
  accent2Dark: '#60a5fa', // blue-400 (skills header) - WCAG AA: 5.74:1 on slate-900
  accent3: '#0ea5e9', // sky-500 (experience) - WCAG AA: 6.42:1 on slate-900
  accent3Dark: '#38bdf8', // sky-400 (experience header) - WCAG AA: 8.31:1 on slate-900
  accent4: '#14b8a6', // teal-500 (projects)
  accent4Dark: '#0d9488', // teal-600
  
  // Skill badge colors (different categories)
  skillBadge1Bg: '#1e293b', // slate-800 (technical skills)
  skillBadge1Text: '#38bdf8', // sky-400
  skillBadge1Border: '#0ea5e966', // sky-500/40
  skillBadge2Bg: '#1e293b', // slate-800 (languages)
  skillBadge2Text: '#22d3ee', // cyan-400
  skillBadge2Border: '#06b6d466', // cyan-500/40
  skillBadge3Bg: '#1e293b', // slate-800 (frameworks)
  skillBadge3Text: '#60a5fa', // blue-400
  skillBadge3Border: '#3b82f666', // blue-500/40
  skillBadge4Bg: '#1e293b', // slate-800 (tools)
  skillBadge4Text: '#2dd4bf', // teal-400
  skillBadge4Border: '#14b8a666', // teal-500/40
};

