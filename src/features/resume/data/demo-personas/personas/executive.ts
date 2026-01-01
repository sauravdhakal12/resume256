import { ResumeContent } from '@/lib/types';

/**
 * PERSONA: Executive (Michael Thompson)
 * Age: ~50 years old (born ~1975)
 * Best for: Executive, Leadership, Consulting templates
 */
export const executiveContent: ResumeContent = {
  contact: {
    name: 'Michael Thompson',
    title: 'Chief Technology Officer',
    email: 'michael.thompson@resume256.com',
    phone: '+1 (555) 678-9012',
    location: 'Boston, MA',
    linkedin: 'linkedin.com/company/resume256',
    profilePhoto: {
      data: '/demo-avatars/Michael Thompson.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Visionary technology executive with 25+ years leading digital transformation and engineering excellence at Fortune 500 companies. Proven track record of building high-performing teams, driving innovation, and delivering technology strategies that create competitive advantage. Board member, industry thought leader, and veteran of the dot-com era through cloud revolution.',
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
      startDate: 'Jan 2018',
      current: true,
      description: [
        'Lead 400-person technology organization with $95M annual budget across 5 global offices',
        'Spearheaded cloud transformation saving $20M annually while improving system uptime to 99.99%',
        'Drove AI/ML initiative generating $75M in new revenue through predictive analytics products',
        'Served on M&A technical due diligence team for 5 acquisitions totaling $800M'
      ],
      teamSize: 400,
    },
    {
      id: 'exec-exp-2',
      company: 'TechGiant Inc.',
      position: 'VP of Engineering',
      location: 'San Francisco, CA',
      startDate: 'Mar 2010',
      endDate: 'Dec 2017',
      current: false,
      description: [
        'Built and scaled engineering organization from 80 to 350 engineers during hypergrowth phase',
        'Architected platform serving 25M+ daily active users with 99.9% availability',
        'Established engineering excellence program reducing production incidents by 70%',
        'Led successful SOC 2 Type II certification and enterprise security initiatives'
      ],
      teamSize: 350,
    },
    {
      id: 'exec-exp-3',
      company: 'Digital Innovations LLC',
      position: 'Director of Engineering',
      location: 'Seattle, WA',
      startDate: 'Jun 2004',
      endDate: 'Feb 2010',
      current: false,
      description: [
        'Led engineering team through critical growth phase from startup to mid-market leader',
        'Grew engineering team from 15 to 80 engineers across 3 product lines',
        'Led technology strategy through Series B-D funding rounds ($120M total raised)',
        'Successfully guided company through IPO preparation and eventual acquisition'
      ],
      teamSize: 80,
    },
    {
      id: 'exec-exp-4',
      company: 'NetSolutions Inc.',
      position: 'Senior Software Architect',
      location: 'Chicago, IL',
      startDate: 'Aug 1999',
      endDate: 'May 2004',
      current: false,
      description: [
        'Designed and built enterprise-scale distributed systems serving Fortune 100 clients',
        'Survived and thrived through dot-com bust by focusing on sustainable business technology',
        'Promoted from Software Engineer to Senior Architect within 3 years',
        'Mentored team of 12 engineers and established code review best practices'
      ],
      teamSize: 12,
    }
  ],
  education: [
    {
      id: 'exec-edu-1',
      institution: 'MIT Sloan School of Management',
      degree: 'Master of Business Administration',
      location: 'Cambridge, MA',
      startDate: 'Sep 2002',
      endDate: 'Jun 2004',
      achievements: [
        'Patrick J. McGovern Scholar',
        'Technology Leadership Certificate',
        'Completed Executive Education while working full-time'
      ]
    },
    {
      id: 'exec-edu-2',
      institution: 'Carnegie Mellon University',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Pittsburgh, PA',
      startDate: 'Sep 1993',
      endDate: 'May 1997',
      gpa: '3.8',
      achievements: [
        'Graduated with University Honors',
        'Undergraduate Research Award',
        'Dean\'s List all semesters'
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
        '$20M annual cost savings',
        '99.99% uptime achieved',
        'Featured in CIO Magazine'
      ]
    },
    {
      id: 'exec-proj-2',
      name: 'AI Center of Excellence',
      description: 'Founded and scaled internal AI/ML center of excellence driving company-wide innovation',
      technologies: ['TensorFlow', 'PyTorch', 'MLOps', 'Data Engineering'],
      highlights: [
        '15 production ML models deployed',
        '$75M revenue generated',
        'Published in Harvard Business Review'
      ]
    }
  ]
};
