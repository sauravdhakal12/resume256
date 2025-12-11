import { ResumeContent } from '../../types';

/**
 * PERSONA: Marketing Director (Jessica Williams)
 * Best for: Executive, Professional, Corporate templates
 */
export const marketingDirectorContent: ResumeContent = {
  contact: {
    name: 'Jessica Williams',
    title: 'Director of Marketing',
    email: 'jessica.williams@email.com',
    phone: '+1 (555) 567-8901',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/jessicawilliams',
    website: 'jessicawilliams.co',
    profilePhoto: {
      data: '/demo-avatars/Jessica Williams.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Dynamic marketing leader with 10+ years driving brand growth and revenue for B2B and B2C companies. Expertise in digital marketing, brand strategy, and demand generation. Successfully launched campaigns that generated $100M+ in pipeline and increased brand awareness by 300%.',
  skills: {
    technical: ['Google Analytics', 'HubSpot', 'Salesforce', 'SQL', 'Adobe Creative Suite'],
    frameworks: ['Brand Strategy', 'Demand Generation', 'Account-Based Marketing', 'Content Strategy'],
    tools: ['Marketo', 'Hootsuite', 'SEMrush', 'Mailchimp', 'Asana'],
    other: ['Team Leadership', 'Budget Management', 'Campaign Strategy', 'Public Relations', 'Event Marketing']
  },
  experience: [
    {
      id: 'mkt-exp-1',
      company: 'TechBrand Solutions',
      position: 'Director of Marketing',
      location: 'New York, NY',
      startDate: 'Feb 2020',
      current: true,
      description: [
        'Lead 15-person marketing team across brand, demand generation, and content functions',
        'Drove 150% increase in qualified leads through integrated ABM and inbound strategies',
        'Managed $5M annual marketing budget, achieving 400% ROI on digital campaigns',
        'Launched company rebrand resulting in 45% increase in unaided brand awareness'
      ],
      teamSize: 15,
    },
    {
      id: 'mkt-exp-2',
      company: 'Growth Marketing Agency',
      position: 'Senior Marketing Manager',
      location: 'Boston, MA',
      startDate: 'May 2016',
      endDate: 'Jan 2020',
      current: false,
      description: [
        'Managed marketing strategy for 12 B2B SaaS clients with combined ARR of $500M',
        'Built and optimized demand generation engine generating 10K+ MQLs monthly',
        'Developed content marketing program that increased organic traffic by 200%',
        'Trained and mentored team of 6 marketing specialists and coordinators'
      ],
      teamSize: 10,
    },
    {
      id: 'mkt-exp-3',
      company: 'Consumer Brands Inc.',
      position: 'Marketing Coordinator',
      location: 'Philadelphia, PA',
      startDate: 'Jun 2013',
      endDate: 'Apr 2016',
      current: false,
      description: [
        'Coordinated multi-channel marketing campaigns for CPG product launches',
        'Managed social media presence across 5 platforms, growing followers by 150%',
        'Analyzed campaign performance and prepared monthly reports for leadership'
      ],
      teamSize: 4,
    }
  ],
  education: [
    {
      id: 'mkt-edu-1',
      institution: 'Northwestern University',
      degree: 'Master of Science',
      field: 'Integrated Marketing Communications',
      location: 'Evanston, IL',
      startDate: 'Sep 2011',
      endDate: 'Jun 2013',
      achievements: [
        'Marketing Excellence Award',
        'Graduate Teaching Assistant'
      ]
    },
    {
      id: 'mkt-edu-2',
      institution: 'Penn State University',
      degree: 'Bachelor of Arts',
      field: 'Communications',
      location: 'State College, PA',
      startDate: 'Sep 2007',
      endDate: 'May 2011',
      gpa: '3.6',
    }
  ],
  projects: [
    {
      id: 'mkt-proj-1',
      name: 'Brand Awareness Campaign',
      description: 'Integrated marketing campaign across digital, PR, and events for product launch',
      technologies: ['HubSpot', 'Google Ads', 'Facebook Ads'],
      highlights: [
        '$25M in pipeline generated',
        '500% increase in web traffic',
        'Webby Award Nominee'
      ]
    },
    {
      id: 'mkt-proj-2',
      name: 'Marketing Automation Overhaul',
      description: 'Redesigned marketing automation workflows for improved lead nurturing',
      technologies: ['Marketo', 'Salesforce', 'ZoomInfo'],
      highlights: [
        '35% improvement in lead-to-opportunity rate',
        '50% reduction in manual processes'
      ]
    }
  ]
};
