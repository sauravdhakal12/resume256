import { ResumeContent } from '@/lib/types';

/**
 * PERSONA: Software Engineer (Alex Johnson)
 * Best for: ATS, Technical, FAANG templates
 */
export const softwareEngineerContent: ResumeContent = {
  contact: {
    name: 'Alex Johnson',
    title: 'Senior Full-Stack Engineer',
    email: 'alex.johnson@resume256.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/company/resume256',
    github: 'github.com/resume256',
    website: 'resume256.com',
    profilePhoto: {
      data: '/demo-avatars/Alex Johnson.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Experienced full-stack software engineer with 8+ years of expertise in building scalable web applications. Specialized in React, Node.js, and cloud architecture. Passionate about clean code, performance optimization, and mentoring junior developers.',
  skills: {
    technical: ['JavaScript', 'TypeScript', 'Python', 'Go'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Express', 'Django'],
    tools: ['Git', 'Docker', 'Kubernetes', 'AWS', 'PostgreSQL', 'MongoDB'],
    other: ['Agile/Scrum', 'CI/CD', 'Microservices', 'REST APIs', 'GraphQL']
  },
  experience: [
    {
      id: 'swe-exp-1',
      company: 'TechCorp Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: 'Mar 2020',
      current: true,
      description: [
        'Led development of microservices architecture serving 5M+ users, improving system reliability by 40%',
        'Architected and implemented real-time data processing pipeline using Node.js and Kafka',
        'Mentored team of 5 junior engineers, conducting code reviews and technical training sessions',
        'Reduced API response time by 60% through database optimization and caching strategies'
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
      teamSize: 12,
    },
    {
      id: 'swe-exp-2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: 'Jun 2017',
      endDate: 'Feb 2020',
      current: false,
      description: [
        'Built and launched MVP for SaaS platform from scratch, acquiring 1000+ paying customers',
        'Developed RESTful APIs and responsive frontend using React and Express',
        'Implemented automated testing suite achieving 85% code coverage',
        'Collaborated with product team to define technical requirements and roadmap'
      ],
      technologies: ['React', 'Express', 'MongoDB', 'Jest', 'AWS'],
      teamSize: 8,
    },
    {
      id: 'swe-exp-3',
      company: 'Digital Agency Co.',
      position: 'Junior Developer',
      location: 'New York, NY',
      startDate: 'Jan 2016',
      endDate: 'May 2017',
      current: false,
      description: [
        'Developed custom WordPress themes and plugins for enterprise clients',
        'Created responsive websites using HTML, CSS, JavaScript, and PHP',
        'Participated in daily standups and sprint planning meetings'
      ],
      technologies: ['JavaScript', 'PHP', 'WordPress', 'MySQL', 'jQuery'],
      teamSize: 5,
    }
  ],
  education: [
    {
      id: 'swe-edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: 'Sep 2012',
      endDate: 'May 2016',
      gpa: '3.7',
      achievements: [
        'Dean\'s List (4 semesters)',
        'President of Computer Science Club',
        'Hackathon Winner - Best Mobile App 2015'
      ]
    }
  ],
  projects: [
    {
      id: 'swe-proj-1',
      name: 'DevTools Dashboard',
      description: 'Open-source developer productivity dashboard with real-time metrics and integrations',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      github: 'github.com/alexjohnson/devtools',
      link: 'devtools-dashboard.dev',
      highlights: [
        '2.5K+ GitHub stars',
        'Featured on Product Hunt',
        'Used by 500+ developers'
      ]
    },
    {
      id: 'swe-proj-2',
      name: 'API Performance Monitor',
      description: 'Lightweight monitoring tool for tracking API response times and error rates',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'Chart.js'],
      github: 'github.com/alexjohnson/api-monitor',
      highlights: [
        'Monitors 10K+ API endpoints',
        'Real-time alerting system'
      ]
    }
  ]
};
