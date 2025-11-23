export interface Tip {
  type: 'info' | 'warning' | 'success' | 'tip';
  title: string;
  content: string | string[];
}

export interface StepTips {
  [key: string]: Tip[];
}

export const wizardTips: StepTips = {
  contact: [
    {
      type: 'tip',
      title: 'Professional Email',
      content: [
        'Use a professional email address.',
        'Avoid nicknames or outdated email providers.',
      ],
    },
    {
      type: 'info',
      title: 'What to Include',
      content: [
        'Full name (as you want it to appear professionally)',
        'Professional email address',
        'Phone number with country code',
        'LinkedIn profile (if active)',
        'GitHub or portfolio (for technical roles)',
      ],
    },
    {
      type: 'warning',
      title: 'Common Mistakes',
      content: [
        'Using unprofessional email addresses',
        'Including too much personal info (age, marital status)',
        'Broken or outdated social media links',
      ],
    },
  ],
  summary: [
    {
      type: 'tip',
      title: 'What to Include',
      content: [
        'Years of experience and your role.',
        'Key technical skills or expertise.',
        'What makes you unique or passionate.',
        'Quantifiable achievements (if possible).',
      ],
    },
    {
      type: 'warning',
      title: 'What to Avoid',
      content: [
        'Generic phrases like "hard worker" or "team player".',
        'Personal information (age, marital status, etc.).',
        'Overly long paragraphs - keep it concise.',
      ],
    },
    {
      type: 'success',
      title: 'Example',
      content: [
        'Experienced software engineer with 5+ years building scalable web applications.',
        'Specialized in React, Node.js, and cloud architecture.',
        'Led teams that improved system performance by 40% and reduced costs by $200K annually.',
      ],
    },
  ],
  skills: [
    {
      type: 'tip',
      title: 'Adding Skills',
      content: [
        'Press Enter to add a skill.',
        'Type multiple skills separated by commas.',
      ],
    },
    {
      type: 'info',
      title: 'How to Organize',
      content: [
        'Technical Skills: Broad concepts (System Design, Cloud Architecture)',
        'Languages: Programming languages you know well',
        'Frameworks: Specific tools and frameworks',
        'Tools: Development tools, platforms, and services',
      ],
    },
    {
      type: 'success',
      title: 'Best Practice',
      content: [
        'List skills in order of proficiency.',
        'Include only skills you can confidently discuss in an interview.',
      ],
    },
  ],
  experience: [
    {
      type: 'tip',
      title: 'Writing Descriptions',
      content: [
        'Start each bullet with an action verb (Led, Built, Improved)',
        'Include quantifiable results when possible (40% faster, $200K saved)',
        'Focus on impact and achievements, not just responsibilities',
        'Keep bullets concise - aim for 1-2 lines each',
      ],
    },
    {
      type: 'info',
      title: 'What to Include',
      content: [
        'Company name and your position',
        'Employment dates (Month Year format)',
        'Key achievements and responsibilities',
        'Technologies and tools you used',
        'Team size if you managed people',
      ],
    },
    {
      type: 'success',
      title: 'Example',
      content: [
        'Led development of microservices architecture, reducing deployment time by 60%.',
        'Mentored team of 5 junior engineers, improving code quality scores by 35%.',
        'Implemented CI/CD pipeline that decreased bugs in production by 45%.',
      ],
    },
  ],
  education: [
    {
      type: 'tip',
      title: 'What to Include',
      content: [
        'Degree type and field of study',
        'Institution name',
        'Graduation date (or expected date)',
        'GPA if 3.5 or higher',
        'Relevant coursework, honors, or achievements',
      ],
    },
    {
      type: 'info',
      title: 'Best Practices',
      content: [
        'List most recent education first',
        'Include relevant certifications',
        'Mention academic honors or scholarships',
        'Add relevant projects or thesis work',
      ],
    },
    {
      type: 'warning',
      title: 'What to Skip',
      content: [
        'High school (if you have a college degree)',
        'GPA below 3.5',
        'Irrelevant coursework',
        'Graduation dates if more than 15 years ago',
      ],
    },
  ],
  projects: [
    {
      type: 'tip',
      title: 'What Makes a Strong Project',
      content: [
        'Clear description of what the project does',
        'Technologies used',
        'Your specific role and contributions',
        'Impact or results (users, performance, etc.)',
        'Links to live demo or GitHub repo',
      ],
    },
    {
      type: 'success',
      title: 'Best Practice',
      content: [
        'Choose projects that demonstrate skills relevant to the job you want.',
        'Quality over quantity - 2-3 impressive projects are better than 10 mediocre ones.',
      ],
    },
    {
      type: 'info',
      title: 'Example',
      content: [
        'Built a real-time collaboration tool using React and WebSockets, serving 10K+ active users.',
        'Implemented end-to-end encryption and reduced latency by 70% through optimized data structures.',
      ],
    },
  ],
};

