import { ResumeContent } from '../../types';

/**
 * PERSONA: Product Manager (Sarah Chen)
 * Best for: Metrics, Leadership, Corporate templates
 */
export const productManagerContent: ResumeContent = {
  contact: {
    name: 'Sarah Chen',
    title: 'Senior Product Manager',
    email: 'sarah.chen@resume256.com',
    phone: '+1 (555) 234-5678',
    location: 'Seattle, WA',
    linkedin: 'linkedin.com/company/resume256',
    website: 'resume256.com',
    profilePhoto: {
      data: '/demo-avatars/Sarah Chen.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Strategic product manager with 7+ years driving product vision and execution at high-growth tech companies. Proven track record of launching products that generated $50M+ in revenue. Expert in data-driven decision making, user research, and cross-functional team leadership.',
  skills: {
    technical: ['SQL', 'Python', 'A/B Testing', 'Data Analysis'],
    frameworks: ['Agile', 'Scrum', 'Lean', 'Design Thinking', 'OKRs'],
    tools: ['Jira', 'Figma', 'Amplitude', 'Mixpanel', 'Tableau', 'Notion'],
    other: ['Product Strategy', 'User Research', 'Roadmapping', 'Stakeholder Management', 'Go-to-Market']
  },
  experience: [
    {
      id: 'pm-exp-1',
      company: 'CloudScale Technologies',
      position: 'Senior Product Manager',
      location: 'Seattle, WA',
      startDate: 'Jan 2021',
      current: true,
      description: [
        'Led product strategy for enterprise collaboration suite serving 2M+ daily active users',
        'Drove 45% increase in user engagement through data-informed feature prioritization',
        'Managed $8M product budget and coordinated 3 cross-functional teams (25 people)',
        'Launched AI-powered search feature resulting in 30% reduction in support tickets'
      ],
      teamSize: 25,
    },
    {
      id: 'pm-exp-2',
      company: 'Fintech Innovations',
      position: 'Product Manager',
      location: 'San Francisco, CA',
      startDate: 'Mar 2018',
      endDate: 'Dec 2020',
      current: false,
      description: [
        'Owned end-to-end product lifecycle for mobile payments platform with 500K users',
        'Increased conversion rate by 35% through iterative UX improvements and A/B testing',
        'Collaborated with engineering to reduce technical debt by 40% while shipping new features',
        'Conducted 100+ user interviews to identify pain points and validate product hypotheses'
      ],
      teamSize: 15,
    },
    {
      id: 'pm-exp-3',
      company: 'E-Commerce Startup',
      position: 'Associate Product Manager',
      location: 'New York, NY',
      startDate: 'Jun 2016',
      endDate: 'Feb 2018',
      current: false,
      description: [
        'Managed product backlog and sprint planning for checkout optimization team',
        'Improved checkout completion rate by 22% through UX research and optimization',
        'Created product requirements documents and user stories for engineering team'
      ],
      teamSize: 8,
    }
  ],
  education: [
    {
      id: 'pm-edu-1',
      institution: 'Stanford University',
      degree: 'Master of Business Administration',
      field: 'Technology Management',
      location: 'Stanford, CA',
      startDate: 'Sep 2014',
      endDate: 'Jun 2016',
      achievements: [
        'Graduated with Distinction',
        'Product Management Club President'
      ]
    },
    {
      id: 'pm-edu-2',
      institution: 'University of Michigan',
      degree: 'Bachelor of Science',
      field: 'Industrial Engineering',
      location: 'Ann Arbor, MI',
      startDate: 'Sep 2010',
      endDate: 'May 2014',
      gpa: '3.8',
    }
  ],
  projects: [
    {
      id: 'pm-proj-1',
      name: 'Product Analytics Framework',
      description: 'Developed internal framework for measuring product success metrics and OKRs',
      technologies: ['Amplitude', 'SQL', 'Python', 'Tableau'],
      highlights: [
        'Adopted by 5 product teams',
        'Reduced reporting time by 60%',
        'Standardized KPI tracking company-wide'
      ]
    }
  ]
};
