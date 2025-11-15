/**
 * Color scheme definition for resume templates
 * Each scheme defines all color variations needed for consistent theming
 */
export interface ColorScheme {
  id: string;
  name: string;
  description: string;

  // Sidebar colors
  sidebarBgFrom: string;
  sidebarBgTo: string;

  // Primary accent colors (for headers, bullets, borders)
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryLighter: string;

  // Text colors on white backgrounds
  accentText: string;
  accentTextHover: string;

  // Badge/tag colors
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;

  // Sidebar text colors
  sectionHeaderText: string;
  bulletColor: string;

  // Border colors
  borderColor: string;

  // Creative template specific colors (optional)
  // Header gradient (3 colors for vibrant gradient effect)
  headerGradientStart?: string;
  headerGradientMid?: string;
  headerGradientEnd?: string;

  // Multiple accent colors for different sections
  accent1?: string; // Summary section
  accent1Dark?: string;
  accent2?: string; // Skills section
  accent2Dark?: string;
  accent3?: string; // Experience section
  accent3Dark?: string;
  accent4?: string; // Projects section
  accent4Dark?: string;

  // Skill badge colors for different categories
  skillBadge1Bg?: string;
  skillBadge1Text?: string;
  skillBadge1Border?: string;
  skillBadge2Bg?: string;
  skillBadge2Text?: string;
  skillBadge2Border?: string;
  skillBadge3Bg?: string;
  skillBadge3Text?: string;
  skillBadge3Border?: string;
  skillBadge4Bg?: string;
  skillBadge4Text?: string;
  skillBadge4Border?: string;
}

