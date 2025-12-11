import { ResumeContent } from '../../types';

/**
 * PERSONA: Management Consultant (David Park)
 * Best for: Consulting, Corporate, Professional templates
 */
export const consultantContent: ResumeContent = {
  contact: {
    name: 'David Park',
    title: 'Senior Management Consultant',
    email: 'david.park@resume256.com',
    phone: '+1 (555) 456-7890',
    location: 'Chicago, IL',
    linkedin: 'linkedin.com/company/resume256',
    profilePhoto: {
      data: '/demo-avatars/David Park.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Results-driven management consultant with 9+ years advising C-suite executives on strategic transformation and operational excellence. Track record of delivering $200M+ in client value across financial services, healthcare, and technology sectors. McKinsey-trained with expertise in organizational design and change management.',
  skills: {
    technical: ['Financial Modeling', 'Excel/VBA', 'SQL', 'Tableau', 'PowerBI'],
    frameworks: ['McKinsey 7S', 'Porter\'s Five Forces', 'Blue Ocean Strategy', 'Balanced Scorecard'],
    tools: ['PowerPoint', 'Think-Cell', 'Miro', 'Salesforce', 'SAP'],
    other: ['Strategic Planning', 'Change Management', 'Stakeholder Engagement', 'Executive Presentations', 'Due Diligence']
  },
  experience: [
    {
      id: 'con-exp-1',
      company: 'McKinsey & Company',
      position: 'Senior Engagement Manager',
      location: 'Chicago, IL',
      startDate: 'Jun 2019',
      current: true,
      description: [
        'Led 15+ strategic engagements for Fortune 500 clients, delivering average ROI of 300%',
        'Managed teams of 8-12 consultants across global offices on transformation programs',
        'Developed $50M cost reduction strategy for major healthcare provider, exceeding targets by 20%',
        'Built proprietary analytics framework now used firm-wide for operational diagnostics'
      ],
      teamSize: 12,
    },
    {
      id: 'con-exp-2',
      company: 'Boston Consulting Group',
      position: 'Consultant',
      location: 'New York, NY',
      startDate: 'Aug 2015',
      endDate: 'May 2019',
      current: false,
      description: [
        'Delivered 20+ client engagements across financial services and technology sectors',
        'Led due diligence for $2B private equity acquisition, identifying $80M in synergies',
        'Designed operating model for digital bank launch, achieving 500K customers in year one',
        'Mentored 5 junior consultants, 4 of whom were promoted within 18 months'
      ],
      teamSize: 8,
    },
    {
      id: 'con-exp-3',
      company: 'Deloitte Consulting',
      position: 'Business Analyst',
      location: 'Boston, MA',
      startDate: 'Jul 2013',
      endDate: 'Jul 2015',
      current: false,
      description: [
        'Supported senior consultants on strategy and operations engagements',
        'Built financial models and conducted market research for client presentations',
        'Analyzed operational data to identify process improvement opportunities'
      ],
      teamSize: 6,
    }
  ],
  education: [
    {
      id: 'con-edu-1',
      institution: 'Harvard Business School',
      degree: 'Master of Business Administration',
      location: 'Boston, MA',
      startDate: 'Sep 2017',
      endDate: 'May 2019',
      achievements: [
        'Baker Scholar (Top 5%)',
        'Consulting Club Co-President',
        'Case Competition Winner'
      ]
    },
    {
      id: 'con-edu-2',
      institution: 'Duke University',
      degree: 'Bachelor of Science',
      field: 'Economics',
      location: 'Durham, NC',
      startDate: 'Sep 2009',
      endDate: 'May 2013',
      gpa: '3.9',
      achievements: [
        'Summa Cum Laude',
        'Phi Beta Kappa'
      ]
    }
  ],
  projects: [
    {
      id: 'con-proj-1',
      name: 'Healthcare Transformation Initiative',
      description: 'Led enterprise-wide digital transformation for regional hospital network',
      technologies: ['SAP', 'Tableau', 'Process Mining'],
      highlights: [
        '$50M annual savings achieved',
        '40% improvement in patient throughput',
        'Winner of Healthcare Innovation Award'
      ]
    }
  ]
};
