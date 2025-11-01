import { ResumeContent } from './types';

// Single demo template content to showcase all theme variants (use stable IDs to avoid SSR/CSR mismatches)
export const demoResumeContent: ResumeContent = {
  contact: {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    github: 'github.com/alexjohnson',
    website: 'alexjohnson.dev'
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
      id: 'exp-1',
      company: 'TechCorp Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2020-03',
      current: true,
      description: [
        'Led development of microservices architecture serving 5M+ users, improving system reliability by 40%',
        'Architected and implemented real-time data processing pipeline using Node.js and Kafka',
        'Mentored team of 5 junior engineers, conducting code reviews and technical training sessions',
        'Reduced API response time by 60% through database optimization and caching strategies'
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker']
    },
    {
      id: 'exp-2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: '2017-06',
      endDate: '2020-02',
      current: false,
      description: [
        'Built and launched MVP for SaaS platform from scratch, acquiring 1000+ paying customers',
        'Developed RESTful APIs and responsive frontend using React and Express',
        'Implemented automated testing suite achieving 85% code coverage',
        'Collaborated with product team to define technical requirements and roadmap'
      ],
      technologies: ['React', 'Express', 'MongoDB', 'Jest', 'AWS']
    },
    {
      id: 'exp-3',
      company: 'Digital Agency Co.',
      position: 'Junior Developer',
      location: 'New York, NY',
      startDate: '2016-01',
      endDate: '2017-05',
      current: false,
      description: [
        'Developed custom WordPress themes and plugins for enterprise clients',
        'Created responsive websites using HTML, CSS, JavaScript, and PHP',
        'Participated in daily standups and sprint planning meetings'
      ],
      technologies: ['JavaScript', 'PHP', 'WordPress', 'MySQL', 'jQuery']
    }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2012-09',
      endDate: '2016-05',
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
      id: 'proj-1',
      name: 'DevTools Dashboard',
      description: 'Open-source developer productivity dashboard with real-time metrics and integrations',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      github: 'github.com/alexjohnson/devtools-dashboard',
      link: 'devtools-dashboard.com',
      highlights: [
        '2.5K+ GitHub stars',
        'Featured on Product Hunt',
        'Used by 500+ developers'
      ]
    },
    {
      id: 'proj-2',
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

