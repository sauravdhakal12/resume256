import { ResumeContent } from './types';

// Generate stable encrypted-looking content for SSR/CSR consistency
// Uses a deterministic hash function to generate consistent "random" strings based on seed
export function generateStableEncryptedContent(seed: string): ResumeContent {
  // Use a simple hash function to generate consistent "random" strings based on seed
  const hash = (str: string, index: number) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) - h + str.charCodeAt(i) + index) | 0;
    }
    return Math.abs(h);
  };

  const generateString = (length: number, offset: number, addSpaces: boolean = true) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      const idx = hash(seed, i + offset) % chars.length;
      result += chars[idx];
      if (addSpaces && (i + 1) % 6 === 0 && i < length - 1) result += ' ';
    }
    return result.trim();
  };

  return {
    contact: {
      name: generateString(14, 0), // No spaces for name
      email: generateString(28, 1),
      phone: generateString(21, 2),
      location: generateString(18, 3),
      linkedin: generateString(35, 4),
      github: generateString(28, 5),
      website: generateString(18, 6)
    },
    summary: generateString(450, 7),
    skills: {
      technical: [generateString(12, 8), generateString(12, 9), generateString(10, 10), generateString(7, 11)],
      frameworks: [generateString(10, 12), generateString(12, 13), generateString(12, 14), generateString(12, 15), generateString(12, 16)],
      tools: [generateString(6, 17), generateString(12, 18), generateString(12, 19), generateString(8, 20), generateString(14, 21), generateString(12, 22)],
      other: [generateString(12, 23), generateString(12, 24), generateString(12, 25), generateString(12, 26), generateString(12, 27)]
    },
    experience: [
      {
        id: 'exp-1',
        company: generateString(18, 28),
        position: generateString(28, 29),
        location: generateString(18, 30),
        startDate: '2020-03',
        current: true,
        description: [
          generateString(180, 31),
          generateString(150, 32),
          generateString(140, 33),
          generateString(130, 34)
        ],
        technologies: [generateString(7, 35), generateString(12, 36), generateString(12, 37), generateString(8, 38), generateString(6, 39), generateString(8, 40)]
      },
      {
        id: 'exp-2',
        company: generateString(15, 41),
        position: generateString(24, 42),
        location: generateString(10, 43),
        startDate: '2017-06',
        endDate: '2020-02',
        current: false,
        description: [
          generateString(140, 44),
          generateString(110, 45),
          generateString(100, 46),
          generateString(100, 47)
        ],
        technologies: [generateString(7, 48), generateString(12, 49), generateString(12, 50), generateString(8, 51), generateString(6, 52)]
      },
      {
        id: 'exp-3',
        company: generateString(22, 53),
        position: generateString(15, 54),
        location: generateString(15, 55),
        startDate: '2016-01',
        endDate: '2017-05',
        current: false,
        description: [
          generateString(90, 56),
          generateString(80, 57),
          generateString(70, 58)
        ],
        technologies: [generateString(12, 59), generateString(6, 60), generateString(12, 61), generateString(8, 62), generateString(12, 63)]
      }
    ],
    education: [
      {
        id: 'edu-1',
        institution: generateString(42, 64),
        degree: generateString(18, 65),
        field: generateString(15, 66),
        location: generateString(12, 67),
        startDate: '2012-09',
        endDate: '2016-05',
        gpa: '3.7',
        achievements: [generateString(28, 68), generateString(35, 69), generateString(42, 70)]
      }
    ],
    projects: [
      {
        id: 'proj-1',
        name: generateString(22, 71),
        description: generateString(350, 72),
        technologies: [generateString(12, 73), generateString(12, 74), generateString(12, 75), generateString(8, 76)],
        github: generateString(28, 77),
        link: generateString(24, 78),
        highlights: [generateString(18, 79), generateString(28, 80), generateString(28, 81)]
      },
      {
        id: 'proj-2',
        name: generateString(24, 82),
        description: generateString(150, 83),
        technologies: [generateString(12, 84), generateString(12, 85), generateString(12, 86), generateString(12, 87)],
        github: generateString(28, 88),
        highlights: [generateString(28, 89), generateString(28, 90)]
      }
    ]
  };
}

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

