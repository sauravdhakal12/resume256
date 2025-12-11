import { ResumeContent } from '../../types';

/**
 * PERSONA: Healthcare Professional (Maya Williams)
 * Suitable for: Professional, Corporate, Leadership, Executive, Consulting, 
 *               ATS-optimized, Academic, Minimal, SidebarPro templates
 * 
 * Background: Experienced Nurse Practitioner with clinical leadership experience
 */
export const healthcareProfessionalContent: ResumeContent = {
  contact: {
    name: 'Maya Williams',
    title: 'Family Nurse Practitioner',
    email: 'maya.williams@email.com',
    phone: '+1 (555) 847-2390',
    location: 'Atlanta, GA',
    linkedin: 'linkedin.com/in/mayawilliamsnp',
    website: 'mayawilliamsnp.com',
    profilePhoto: {
      data: '/demo-avatars/Maya Williams.webp',
      mimeType: 'image/webp',
    },
  },
  summary: 'Board-certified Family Nurse Practitioner with 10+ years of clinical experience in primary care and community health. Proven track record in patient-centered care, chronic disease management, and healthcare team leadership. Passionate about reducing health disparities and improving access to quality care in underserved communities.',
  skills: {
    technical: ['Primary Care', 'Chronic Disease Management', 'Health Assessments', 'Diagnostic Procedures'],
    frameworks: ['Epic EMR', 'Cerner', 'Telemedicine Platforms', 'Clinical Decision Support'],
    tools: ['Patient Education', 'Care Coordination', 'Quality Improvement', 'Evidence-Based Practice'],
    other: ['Team Leadership', 'Cultural Competency', 'HIPAA Compliance', 'Bilingual (English/Spanish)']
  },
  experience: [
    {
      id: 'hp-exp-1',
      company: 'Emory Healthcare',
      position: 'Lead Nurse Practitioner',
      location: 'Atlanta, GA',
      startDate: 'Aug 2020',
      current: true,
      description: [
        'Lead a team of 8 nurse practitioners and clinical staff across 3 primary care clinics serving 15,000+ patients annually',
        'Reduced emergency department visits by 35% through implementation of chronic care management program',
        'Established telemedicine program during COVID-19, achieving 98% patient satisfaction scores',
        'Mentored and trained 12 NP students and new graduate practitioners in clinical protocols'
      ],
      technologies: ['Epic EMR', 'Telemedicine', 'Population Health Analytics', 'Quality Metrics'],
      teamSize: 8,
    },
    {
      id: 'hp-exp-2',
      company: 'Grady Health System',
      position: 'Family Nurse Practitioner',
      location: 'Atlanta, GA',
      startDate: 'Jun 2016',
      endDate: 'Jul 2020',
      current: false,
      description: [
        'Provided comprehensive primary care to diverse patient population of 2,500+ in underserved community',
        'Managed complex cases including diabetes, hypertension, and mental health co-morbidities',
        'Led quality improvement initiative that increased preventive screening rates by 45%',
        'Collaborated with social workers and community organizations to address social determinants of health'
      ],
      technologies: ['Cerner', 'Point-of-Care Testing', 'Care Coordination', 'Community Health'],
      teamSize: 12,
    },
    {
      id: 'hp-exp-3',
      company: 'Piedmont Hospital',
      position: 'Registered Nurse - ICU',
      location: 'Atlanta, GA',
      startDate: 'May 2012',
      endDate: 'May 2016',
      current: false,
      description: [
        'Provided critical care nursing to patients in 24-bed medical-surgical ICU',
        'Served as charge nurse and preceptor for new graduate nurses',
        'Achieved CCRN certification and participated in rapid response team'
      ],
      technologies: ['Critical Care', 'Ventilator Management', 'Hemodynamic Monitoring', 'Code Blue Response'],
      teamSize: 20,
    }
  ],
  education: [
    {
      id: 'hp-edu-1',
      institution: 'Emory University',
      degree: 'Doctor of Nursing Practice',
      field: 'Family Practice',
      location: 'Atlanta, GA',
      startDate: 'Aug 2018',
      endDate: 'May 2021',
      gpa: '3.9',
      achievements: [
        'DNP Project: Reducing A1C Levels Through Community-Based Interventions',
        'Jonas Scholar recipient',
        'Published in Journal of the American Association of Nurse Practitioners'
      ]
    },
    {
      id: 'hp-edu-2',
      institution: 'Georgia State University',
      degree: 'Master of Science in Nursing',
      field: 'Family Nurse Practitioner',
      location: 'Atlanta, GA',
      startDate: 'Aug 2014',
      endDate: 'May 2016',
      gpa: '3.8',
      achievements: [
        'Sigma Theta Tau International Honor Society',
        'Graduate Research Assistant'
      ]
    },
    {
      id: 'hp-edu-3',
      institution: 'Spelman College',
      degree: 'Bachelor of Science',
      field: 'Biology (Pre-Nursing)',
      location: 'Atlanta, GA',
      startDate: 'Aug 2008',
      endDate: 'May 2012',
      gpa: '3.7',
      achievements: [
        'Magna Cum Laude',
        'Health Careers Society President'
      ]
    }
  ],
  projects: [
    {
      id: 'hp-proj-1',
      name: 'Community Health Outreach Program',
      description: 'Founded mobile health clinic initiative providing free screenings and health education in underserved Atlanta neighborhoods',
      technologies: ['Community Health', 'Health Education', 'Preventive Care', 'Grant Writing'],
      highlights: [
        'Served 3,000+ patients in first year',
        'Secured $250K in grant funding',
        'Partnered with 12 community organizations'
      ]
    },
    {
      id: 'hp-proj-2',
      name: 'Telehealth Access Initiative',
      description: 'Developed and implemented telemedicine program to improve healthcare access for elderly and homebound patients',
      technologies: ['Telemedicine', 'Patient Education', 'Technology Training', 'Care Coordination'],
      highlights: [
        'Enrolled 500+ patients in program',
        '40% reduction in missed appointments',
        'Featured in Georgia Nursing Magazine'
      ]
    }
  ]
};
