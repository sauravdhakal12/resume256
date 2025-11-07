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
}

