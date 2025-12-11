import { ResumeContent } from '../../types';

/**
 * PERSONA: Executive (Michael Thompson)
 * Best for: Executive, Leadership, Consulting templates
 */
export const executiveContent: ResumeContent = {
  contact: {
    name: 'Michael Thompson',
    title: 'Chief Technology Officer',
    email: 'michael.thompson@email.com',
    phone: '+1 (555) 678-9012',
    location: 'Boston, MA',
    linkedin: 'linkedin.com/in/michaelthompson',
    profilePhoto: {
      data: '/demo-avatars/Michael Thompson.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Visionary technology executive with 15+ years leading digital transformation and engineering excellence at Fortune 500 companies. Proven track record of building high-performing teams, driving innovation, and delivering technology strategies that create competitive advantage. Board member and industry thought leader.',
  skills: {
    technical: ['Enterprise Architecture', 'Cloud Strategy', 'AI/ML', 'Cybersecurity'],
    frameworks: ['TOGAF', 'SAFe', 'ITIL', 'DevOps', 'Zero Trust'],
    tools: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'ServiceNow'],
    other: ['P&L Management', 'M&A Integration', 'Board Relations', 'Investor Relations', 'Executive Leadership']
  },
  experience: [
    {
      id: 'exec-exp-1',
      company: 'Enterprise Corp',
      position: 'Chief Technology Officer',
      location: 'Boston, MA',
      startDate: 'Jan 2019',
      current: true,
      description: [
        'Lead 300-person technology organization with $75M annual budget across 4 global offices',
        'Spearheaded cloud transformation saving $15M annually while improving system uptime to 99.99%',
        'Drove AI/ML initiative generating $50M in new revenue through predictive analytics products',
        'Served on M&A technical due diligence team for 3 acquisitions totaling $500M'
      ],
      teamSize: 300,
    },
    {
      id: 'exec-exp-2',
      company: 'TechGiant Inc.',
      position: 'VP of Engineering',
      location: 'San Francisco, CA',
      startDate: 'Mar 2014',
      endDate: 'Dec 2018',
      current: false,
      description: [
        'Built and scaled engineering organization from 50 to 200 engineers during hypergrowth phase',
        'Architected platform serving 10M+ daily active users with 99.9% availability',
        'Established engineering excellence program reducing production incidents by 70%',
        'Led successful SOC 2 Type II certification and enterprise security initiatives'
      ],
      teamSize: 200,
    },
    {
      id: 'exec-exp-3',
      company: 'Startup Ventures',
      position: 'Director of Engineering',
      location: 'Seattle, WA',
      startDate: 'Jun 2009',
      endDate: 'Feb 2014',
      current: false,
      description: [
        'Joined as first engineering hire and built core platform from ground up',
        'Grew engineering team from 1 to 40 while maintaining startup velocity',
        'Led technology strategy through Series A-C funding rounds ($45M total raised)',
        'Successfully guided company through acquisition by Fortune 500 company'
      ],
      teamSize: 40,
    }
  ],
  education: [
    {
      id: 'exec-edu-1',
      institution: 'MIT Sloan School of Management',
      degree: 'Master of Business Administration',
      location: 'Cambridge, MA',
      startDate: 'Sep 2007',
      endDate: 'Jun 2009',
      achievements: [
        'Patrick J. McGovern Scholar',
        'Technology Leadership Certificate'
      ]
    },
    {
      id: 'exec-edu-2',
      institution: 'Carnegie Mellon University',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Pittsburgh, PA',
      startDate: 'Sep 2001',
      endDate: 'May 2005',
      gpa: '3.8',
      achievements: [
        'Graduated with University Honors',
        'Undergraduate Research Award'
      ]
    }
  ],
  projects: [
    {
      id: 'exec-proj-1',
      name: 'Enterprise Cloud Migration',
      description: 'Led company-wide migration from on-premise infrastructure to cloud-native architecture',
      technologies: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
      highlights: [
        '$15M annual cost savings',
        '99.99% uptime achieved',
        'Featured in CIO Magazine'
      ]
    }
  ]
};
