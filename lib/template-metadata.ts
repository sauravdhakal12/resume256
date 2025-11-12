import { ResumeTheme } from './types';

export interface TemplateMetadata {
  value: ResumeTheme;
  label: string;
  description: string;
  industries: string[];
  bestFor: string[];
  characteristics: string[];
}

export const TEMPLATE_METADATA: TemplateMetadata[] = [
  {
    value: 'professional',
    label: 'Professional',
    description: 'Clean and versatile design',
    industries: ['Business', 'Marketing', 'Sales', 'HR', 'Operations', 'General'],
    bestFor: ['Business professionals', 'Mid-level positions', 'General applications'],
    characteristics: ['Clean design', 'Color accents', 'Professional appearance']
  },
  {
    value: 'modern',
    label: 'Modern',
    description: 'Contemporary with gradient accents',
    industries: ['Digital Marketing', 'Design', 'Creative Agencies', 'Tech Startups'],
    bestFor: ['Marketing professionals', 'Modern companies', 'Creative roles'],
    characteristics: ['Gradient backgrounds', 'Modern badges', 'Contemporary styling']
  },
  {
    value: 'minimal',
    label: 'Minimal',
    description: 'Simple and elegant',
    industries: ['Design', 'Architecture', 'Creative Services', 'Boutique Firms'],
    bestFor: ['Designers', 'Architects', 'Minimalist professionals'],
    characteristics: ['Centered design', 'Minimal decoration', 'Content-focused']
  },
  {
    value: 'creative',
    label: 'Creative',
    description: 'Bold and colorful design',
    industries: ['Advertising', 'Graphic Design', 'Marketing', 'Media', 'Entertainment'],
    bestFor: ['Creative professionals', 'Designers', 'Content creators'],
    characteristics: ['Colorful cards', 'Creative badges', 'Visual impact']
  },
  {
    value: 'executive',
    label: 'Executive',
    description: 'Sophisticated sidebar layout',
    industries: ['C-Suite', 'Senior Management', 'Executive Leadership'],
    bestFor: ['Directors', 'VPs', 'C-level executives', 'Senior managers'],
    characteristics: ['Sidebar layout', 'Sophisticated design', 'Leadership focus']
  },
  {
    value: 'technical',
    label: 'Technical',
    description: 'Terminal-inspired dark theme',
    industries: ['Software Development', 'DevOps', 'Cybersecurity', 'Systems Engineering'],
    bestFor: ['Developers', 'Technical roles', 'Tech enthusiasts'],
    characteristics: ['Dark theme', 'Terminal style', 'Monospace font']
  },
  {
    value: 'compact',
    label: 'Compact',
    description: 'Space-efficient layout',
    industries: ['Any industry with extensive experience'],
    bestFor: ['Experienced professionals', '10+ years experience', 'Career changers'],
    characteristics: ['Space-efficient', 'Tight spacing', 'Fits more content']
  },
  {
    value: 'cyberpunk',
    label: 'Cyberpunk',
    description: 'Futuristic neon design',
    industries: ['Gaming', 'Creative Tech', 'Startups', 'Digital Media'],
    bestFor: ['Game developers', 'Creative technologists', 'Startup culture'],
    characteristics: ['Neon colors', 'Dark theme', 'Futuristic design']
  },
  {
    value: 'corporate',
    label: 'Corporate',
    description: 'Traditional business style',
    industries: ['Finance', 'Banking', 'Insurance', 'Accounting', 'Corporate'],
    bestFor: ['Corporate roles', 'Financial analysts', 'Accountants'],
    characteristics: ['Conservative', 'Professional', 'Traditional']
  },
  {
    value: 'consulting',
    label: 'Consulting',
    description: 'Impact-focused presentation',
    industries: ['Management Consulting', 'Strategy', 'Business Consulting'],
    bestFor: ['Consultants', 'McKinsey', 'BCG', 'Bain', 'Big 4'],
    characteristics: ['Impact-focused', 'Business results', 'Problem-solving']
  },
  {
    value: 'academic',
    label: 'Academic',
    description: 'Formal academic style',
    industries: ['Higher Education', 'Research', 'Academia', 'Scientific Research'],
    bestFor: ['Professors', 'Researchers', 'PhD candidates', 'Postdocs'],
    characteristics: ['Serif fonts', 'Formal style', 'Education-first']
  },
  {
    value: 'classicats',
    label: "ClassicATS's Resume",
    description: 'r/EngineeringResumes favorite',
    industries: ['Software Engineering', 'IT', 'Computer Science', 'Tech'],
    bestFor: ['Software engineers', 'Entry-mid level developers', 'Technical roles'],
    characteristics: ['ATS-optimized', 'Clean hierarchy', 'Centered header']
  },
  {
    value: 'sidebarpro',
    label: 'Sidebar Pro',
    description: 'Two-column professional layout',
    industries: ['Tech (Experienced)', 'Creative Tech', 'Product Management'],
    bestFor: ['Senior developers', 'Tech leads', 'Experienced professionals'],
    characteristics: ['Two-column', 'Minimalist', 'Visually appealing']
  },
  {
    value: 'leadership',
    label: 'Leadership Focused',
    description: 'Leadership Principles and metrics focused',
    industries: ['E-commerce', 'Tech Leadership', 'Management Roles'],
    bestFor: ['Leadership roles', 'Senior positions', 'Metric-focused positions'],
    characteristics: ['Metrics highlighted', 'STAR format', 'Impact-focused']
  },
  {
    value: 'faaangswe',
    label: 'FAANG SWE',
    description: 'Big tech engineering style',
    industries: ['Software Engineering', 'FAANG', 'Tech Giants'],
    bestFor: ['Big tech companies', 'Software engineering roles', 'Tech startups'],
    characteristics: ['Clean', 'Accomplishment-focused', 'Minimalist']
  },
  {
    value: 'atsoptimized',
    label: 'ATS Optimized',
    description: 'Maximum ATS compatibility',
    industries: ['Large Corporations', 'Government', 'Healthcare', 'Education', 'Manufacturing'],
    bestFor: ['ATS submissions', 'Corporate jobs', 'Maximum compatibility'],
    characteristics: ['98%+ parse rate', 'Simple formatting', 'Standard headers']
  },
  {
    value: 'hybridats',
    label: 'Hybrid ATS',
    description: 'ATS-friendly with visual appeal',
    industries: ['Tech Startups', 'Scale-ups', 'Modern Companies', 'Digital Agencies'],
    bestFor: ['Modern companies', 'Hybrid hiring', 'Design-conscious roles'],
    characteristics: ['ATS compatible', 'Visual appeal', 'Balanced approach']
  },
  {
    value: 'metrics',
    label: 'Metrics Focused',
    description: 'Data-driven achievements',
    industries: ['Consulting', 'Data Analytics', 'Business Intelligence', 'Performance Management'],
    bestFor: ['Senior roles', 'Leadership', 'Data-driven companies'],
    characteristics: ['Numbers highlighted', 'Metrics emphasis', 'Impact-focused']
  },
  {
    value: 'simpleats',
    label: 'Simple ATS',
    description: 'Ultra-minimal for maximum parsing',
    industries: ['Government', 'Public Sector', 'Defense', 'Federal Jobs', 'Conservative'],
    bestFor: ['Government positions', 'Federal jobs', 'Regulated industries'],
    characteristics: ['Ultra-minimal', 'No colors', 'Maximum parsability']
  }
];

/**
 * Get metadata for a specific template
 */
export function getTemplateMetadata(theme: ResumeTheme): TemplateMetadata | undefined {
  return TEMPLATE_METADATA.find(t => t.value === theme);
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

