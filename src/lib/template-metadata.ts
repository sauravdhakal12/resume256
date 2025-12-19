import { ResumeTheme } from './types';

// Photo position and styling configuration for templates that support profile photos
export type PhotoPosition = 'header-left' | 'header-right' | 'sidebar-top' | 'sidebar-center';
export type PhotoShape = 'circle' | 'rounded' | 'square';

export interface PhotoConfig {
  position: PhotoPosition;
  shape: PhotoShape;
  maxSize: { width: number; height: number };
}

export interface TemplateMetadata {
  value: ResumeTheme;
  label: string;
  description: string;
  industries: string[];
  bestFor: string[];
  characteristics: string[];
  supportsProfilePhoto: boolean; // Whether this template can display a profile photo
  photoConfig?: PhotoConfig; // Configuration for photo display (only if supportsProfilePhoto is true)
}

export const TEMPLATE_METADATA: TemplateMetadata[] = [
  {
    value: 'professional',
    label: 'Professional',
    description: 'Clean and versatile design',
    industries: ['Business', 'Marketing', 'Sales', 'HR', 'Operations', 'General'],
    bestFor: ['Business professionals', 'Mid-level positions', 'General applications'],
    characteristics: ['Clean design', 'Color accents', 'Professional appearance'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-left', shape: 'circle', maxSize: { width: 120, height: 120 } },
  },
  {
    value: 'executive',
    label: 'Executive',
    description: 'Sophisticated sidebar layout',
    industries: ['C-Suite', 'Senior Management', 'Executive Leadership'],
    bestFor: ['Directors', 'VPs', 'C-level executives', 'Senior managers'],
    characteristics: ['Sidebar layout', 'Sophisticated design', 'Leadership focus'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'sidebar-top', shape: 'circle', maxSize: { width: 150, height: 150 } },
  },
  {
    value: 'modern',
    label: 'Modern',
    description: 'Contemporary with gradient accents',
    industries: ['Digital Marketing', 'Design', 'Creative Agencies', 'Tech Startups'],
    bestFor: ['Marketing professionals', 'Modern companies', 'Creative roles'],
    characteristics: ['Gradient backgrounds', 'Modern badges', 'Contemporary styling'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-right', shape: 'rounded', maxSize: { width: 100, height: 100 } },
  },
  {
    value: 'minimal',
    label: 'Minimal',
    description: 'Simple and elegant',
    industries: ['Design', 'Architecture', 'Creative Services', 'Boutique Firms'],
    bestFor: ['Designers', 'Architects', 'Minimalist professionals'],
    characteristics: ['Centered design', 'Minimal decoration', 'Content-focused'],
    supportsProfilePhoto: false, // Minimal design - no photos
  },
  {
    value: 'compact',
    label: 'Compact',
    description: 'Space-efficient layout',
    industries: ['Any industry with extensive experience'],
    bestFor: ['Experienced professionals', '10+ years experience', 'Career changers'],
    characteristics: ['Space-efficient', 'Tight spacing', 'Fits more content'],
    supportsProfilePhoto: false, // Space-efficient - no photos
  },
  {
    value: 'corporate',
    label: 'Corporate',
    description: 'Traditional business style',
    industries: ['Finance', 'Banking', 'Insurance', 'Accounting', 'Corporate'],
    bestFor: ['Corporate roles', 'Financial analysts', 'Accountants'],
    characteristics: ['Conservative', 'Professional', 'Traditional'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-left', shape: 'square', maxSize: { width: 100, height: 100 } },
  },
  {
    value: 'consulting',
    label: 'Consulting',
    description: 'Impact-focused presentation',
    industries: ['Management Consulting', 'Strategy', 'Business Consulting'],
    bestFor: ['Consultants', 'McKinsey', 'BCG', 'Bain', 'Big 4'],
    characteristics: ['Impact-focused', 'Business results', 'Problem-solving'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-right', shape: 'circle', maxSize: { width: 90, height: 90 } },
  },
  {
    value: 'academic',
    label: 'Academic',
    description: 'Formal academic style',
    industries: ['Higher Education', 'Research', 'Academia', 'Scientific Research'],
    bestFor: ['Professors', 'Researchers', 'PhD candidates', 'Postdocs'],
    characteristics: ['Serif fonts', 'Formal style', 'Education-first'],
    supportsProfilePhoto: false, // Academic CVs typically don't include photos
  },
  {
    value: 'classicats',
    label: 'Classic ATS',
    description: 'Single-column ATS-optimized design',
    industries: ['Software Engineering', 'IT', 'Computer Science', 'Tech'],
    bestFor: ['Software engineers', 'Entry-mid level developers', 'Technical roles'],
    characteristics: ['ATS-optimized', 'Clean hierarchy', 'Centered header'],
    supportsProfilePhoto: false, // ATS - photos hurt parsing
  },
  {
    value: 'sidebarpro',
    label: 'Sidebar Pro',
    description: 'Two-column professional layout',
    industries: ['Tech (Experienced)', 'Creative Tech', 'Product Management'],
    bestFor: ['Senior developers', 'Tech leads', 'Experienced professionals'],
    characteristics: ['Two-column', 'Minimalist', 'Visually appealing'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'sidebar-top', shape: 'circle', maxSize: { width: 140, height: 140 } },
  },
  {
    value: 'leadership',
    label: 'Leadership Focused',
    description: 'Leadership Principles and metrics focused',
    industries: ['E-commerce', 'Tech Leadership', 'Management Roles'],
    bestFor: ['Leadership roles', 'Senior positions', 'Metric-focused positions'],
    characteristics: ['Metrics highlighted', 'STAR format', 'Impact-focused'],
    supportsProfilePhoto: false, // Content-focused - no photos
  },
  {
    value: 'faaangswe',
    label: 'FAANG SWE',
    description: 'Big tech engineering style',
    industries: ['Software Engineering', 'FAANG', 'Tech Giants'],
    bestFor: ['Big tech companies', 'Software engineering roles', 'Tech startups'],
    characteristics: ['Clean', 'Accomplishment-focused', 'Minimalist'],
    supportsProfilePhoto: false, // Tech industry norms - no photos
  },
  {
    value: 'atsoptimized',
    label: 'ATS Optimized',
    description: 'Maximum ATS compatibility',
    industries: ['Large Corporations', 'Government', 'Healthcare', 'Education', 'Manufacturing'],
    bestFor: ['ATS submissions', 'Corporate jobs', 'Maximum compatibility'],
    characteristics: ['98%+ parse rate', 'Simple formatting', 'Standard headers'],
    supportsProfilePhoto: false, // ATS - photos hurt parsing
  },
  {
    value: 'hybridats',
    label: 'Hybrid ATS',
    description: 'ATS-friendly with visual appeal',
    industries: ['Tech Startups', 'Scale-ups', 'Modern Companies', 'Digital Agencies'],
    bestFor: ['Modern companies', 'Hybrid hiring', 'Design-conscious roles'],
    characteristics: ['ATS compatible', 'Visual appeal', 'Balanced approach'],
    supportsProfilePhoto: false, // ATS compatibility - no photos
  },
  {
    value: 'metrics',
    label: 'Metrics Focused',
    description: 'Data-driven achievements',
    industries: ['Consulting', 'Data Analytics', 'Business Intelligence', 'Performance Management'],
    bestFor: ['Senior roles', 'Leadership', 'Data-driven companies'],
    characteristics: ['Numbers highlighted', 'Metrics emphasis', 'Impact-focused'],
    supportsProfilePhoto: false, // Data-focused - no photos
  },
  {
    value: 'simpleats',
    label: 'Simple ATS',
    description: 'Ultra-minimal for maximum parsing',
    industries: ['Government', 'Public Sector', 'Defense', 'Federal Jobs', 'Conservative'],
    bestFor: ['Government positions', 'Federal jobs', 'Regulated industries'],
    characteristics: ['Ultra-minimal', 'No colors', 'Maximum parsability'],
    supportsProfilePhoto: false, // ATS - photos hurt parsing
  },
  {
    value: 'creative',
    label: 'Creative',
    description: 'Bold and colorful design',
    industries: ['Advertising', 'Graphic Design', 'Marketing', 'Media', 'Entertainment'],
    bestFor: ['Creative professionals', 'Designers', 'Content creators'],
    characteristics: ['Colorful cards', 'Creative badges', 'Visual impact'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-left', shape: 'rounded', maxSize: { width: 120, height: 120 } },
  },
  {
    value: 'technical',
    label: 'Technical',
    description: 'Experimental terminal-style design - for fun and personal projects',
    industries: [],
    bestFor: [],
    characteristics: ['Experimental', 'Dark theme', 'Not recommended for job applications'],
    supportsProfilePhoto: false, // Terminal-style - photos inappropriate
  },
  {
    value: 'cyberpunk',
    label: 'Cyberpunk',
    description: 'Experimental neon design - for fun and creative projects',
    industries: [],
    bestFor: [],
    characteristics: ['Experimental', 'Neon colors', 'Not recommended for job applications'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-left', shape: 'circle', maxSize: { width: 120, height: 120 } },
  },
  {
    value: 'impact',
    label: 'Impact',
    description: 'High-impact design for hiring managers',
    industries: ['Tech', 'Startups', 'Creative', 'Executive', 'General'],
    bestFor: ['Job seekers wanting to stand out', 'Modern professionals', 'Impact-focused roles'],
    characteristics: ['Bold typography', 'High contrast', 'Modern layout', 'Visual hierarchy'],
    supportsProfilePhoto: true,
    photoConfig: { position: 'header-left', shape: 'rounded', maxSize: { width: 140, height: 140 } },
  },
];

/**
 * Get metadata for a specific template
 */
export function getTemplateMetadata(theme: ResumeTheme): TemplateMetadata | undefined {
  return TEMPLATE_METADATA.find(t => t.value === theme);
}

/**
 * Check if a template supports profile photos
 */
export function templateSupportsProfilePhoto(theme: ResumeTheme): boolean {
  const metadata = getTemplateMetadata(theme);
  return metadata?.supportsProfilePhoto ?? false;
}

/**
 * Get photo configuration for a template
 */
export function getTemplatePhotoConfig(theme: ResumeTheme): PhotoConfig | undefined {
  const metadata = getTemplateMetadata(theme);
  return metadata?.supportsProfilePhoto ? metadata.photoConfig : undefined;
}

/**
 * Get all templates that support profile photos
 */
export function getTemplatesWithPhotoSupport(): TemplateMetadata[] {
  return TEMPLATE_METADATA.filter(t => t.supportsProfilePhoto);
}

/**
 * Get all unique industries across all templates
 */
export function getAllIndustries(): string[] {
  const industries = new Set<string>();
  TEMPLATE_METADATA.forEach(template => {
    template.industries.forEach(industry => industries.add(industry));
  });
  return Array.from(industries).sort();
}

/**
 * Filter templates by industry
 */
export function filterTemplatesByIndustry(industry: string): TemplateMetadata[] {
  return TEMPLATE_METADATA.filter(template =>
    template.industries.some(i => i.toLowerCase().includes(industry.toLowerCase()))
  );
}

/**
 * Get templates sorted by relevance for an industry
 */
export function getTemplatesForIndustry(industry: string): TemplateMetadata[] {
  const filtered = filterTemplatesByIndustry(industry);
  // Sort by number of matching industries (more specific matches first)
  return filtered.sort((a, b) => {
    const aMatches = a.industries.filter(i => i.toLowerCase().includes(industry.toLowerCase())).length;
    const bMatches = b.industries.filter(i => i.toLowerCase().includes(industry.toLowerCase())).length;
    return bMatches - aMatches;
  });
}

/**
 * Templates that support animations
 * Add templates here as they get animation support
 */
export const TEMPLATES_WITH_ANIMATION_SUPPORT: ResumeTheme[] = [
  'professional',
  'executive',
  'impact',
];

/**
 * Check if a template supports animations
 */
export function templateSupportsAnimations(theme: ResumeTheme): boolean {
  return TEMPLATES_WITH_ANIMATION_SUPPORT.includes(theme);
}
