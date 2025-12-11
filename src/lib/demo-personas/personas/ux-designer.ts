import { ResumeContent } from '../../types';

/**
 * PERSONA: UX Designer (Maya Rodriguez)
 * Best for: Creative, Modern, Sidebar templates
 */
export const uxDesignerContent: ResumeContent = {
  contact: {
    name: 'Maya Rodriguez',
    title: 'Senior UX/UI Designer',
    email: 'maya.rodriguez@email.com',
    phone: '+1 (555) 345-6789',
    location: 'Los Angeles, CA',
    linkedin: 'linkedin.com/in/mayarodriguez',
    website: 'mayarodriguez.design',
    profilePhoto: {
      data: '/demo-avatars/Maya Rodriguez.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Award-winning UX/UI designer with 6+ years crafting intuitive digital experiences for Fortune 500 companies and innovative startups. Specialized in design systems, user research, and accessible design. Passionate about creating products that delight users while achieving business goals.',
  skills: {
    technical: ['Figma', 'Sketch', 'Adobe XD', 'Principle', 'Framer'],
    frameworks: ['Design Systems', 'Atomic Design', 'Material Design', 'Human Interface Guidelines'],
    tools: ['InVision', 'Zeplin', 'Miro', 'Hotjar', 'UserTesting', 'Maze'],
    other: ['User Research', 'Wireframing', 'Prototyping', 'Accessibility (WCAG)', 'Design Sprints']
  },
  experience: [
    {
      id: 'ux-exp-1',
      company: 'DesignFirst Agency',
      position: 'Senior UX Designer',
      location: 'Los Angeles, CA',
      startDate: 'Apr 2021',
      current: true,
      description: [
        'Lead designer for Fortune 500 client projects, managing design team of 4 across multiple time zones',
        'Created comprehensive design system adopted by 3 enterprise clients, reducing design inconsistencies by 75%',
        'Conducted user research studies with 200+ participants, improving product usability scores by 40%',
        'Redesigned e-commerce checkout flow resulting in 28% increase in conversion rate'
      ],
      teamSize: 12,
    },
    {
      id: 'ux-exp-2',
      company: 'TechStart Inc.',
      position: 'UX/UI Designer',
      location: 'San Francisco, CA',
      startDate: 'Aug 2018',
      endDate: 'Mar 2021',
      current: false,
      description: [
        'Designed mobile app interface for health & fitness startup with 100K+ downloads',
        'Built and maintained component library in Figma, improving design-to-dev handoff efficiency by 50%',
        'Facilitated design thinking workshops with stakeholders to align on product vision',
        'Implemented accessibility improvements achieving WCAG 2.1 AA compliance'
      ],
      teamSize: 8,
    },
    {
      id: 'ux-exp-3',
      company: 'Creative Studio',
      position: 'Junior Designer',
      location: 'Austin, TX',
      startDate: 'Jun 2017',
      endDate: 'Jul 2018',
      current: false,
      description: [
        'Created wireframes and high-fidelity mockups for web and mobile applications',
        'Collaborated with developers to ensure pixel-perfect implementation',
        'Designed marketing materials and brand assets for client campaigns'
      ],
      teamSize: 5,
    }
  ],
  education: [
    {
      id: 'ux-edu-1',
      institution: 'Rhode Island School of Design',
      degree: 'Bachelor of Fine Arts',
      field: 'Graphic Design',
      location: 'Providence, RI',
      startDate: 'Sep 2013',
      endDate: 'May 2017',
      gpa: '3.9',
      achievements: [
        'Valedictorian',
        'AIGA Design Award Winner',
        'Senior Thesis: "Designing for Empathy"'
      ]
    }
  ],
  projects: [
    {
      id: 'ux-proj-1',
      name: 'Accessible Design Toolkit',
      description: 'Open-source Figma plugin and resource kit for creating WCAG-compliant designs',
      technologies: ['Figma', 'TypeScript', 'Accessibility'],
      link: 'accessibledesign.tools',
      highlights: [
        '5K+ downloads',
        'Featured in Figma Community',
        'Used by 50+ design teams'
      ]
    },
    {
      id: 'ux-proj-2',
      name: 'Design System Documentation',
      description: 'Comprehensive documentation site for enterprise design system with interactive examples',
      technologies: ['Storybook', 'React', 'Figma API'],
      link: 'designsystem.example.com',
      highlights: [
        'Reduced onboarding time by 40%',
        'Serves 200+ designers and developers'
      ]
    }
  ]
};
