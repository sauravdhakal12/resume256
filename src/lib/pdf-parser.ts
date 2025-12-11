import { ResumeContent } from './types';
import { v4 as uuidv4 } from 'uuid';
import PDFParser from 'pdf2json';

interface ParsedResume {
  content: ResumeContent;
  rawText: string;
}

/**
 * Parse a PDF resume and extract structured data
 */
export async function parseResumePDF(buffer: Buffer): Promise<ParsedResume> {
  // Parse PDF using pdf2json
  const text = await extractTextFromPDF(buffer);
  // SECURITY: Don't log text length - could reveal document size patterns

  // Extract structured data
  const content = extractResumeData(text);

  return {
    content,
    rawText: text,
  };
}

/**
 * Extract text from PDF buffer using pdf2json
 */
interface PDFErrorData {
  parserError: string;
}

interface PDFText {
  R: Array<{ T: string }>;
}

interface PDFPage {
  Texts?: PDFText[];
}

interface PDFData {
  Pages?: PDFPage[];
}

async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pdfParser = new (PDFParser as any)(null, 1);

    pdfParser.on('pdfParser_dataError', (errData: PDFErrorData) => {
      reject(new Error(errData.parserError));
    });

    pdfParser.on('pdfParser_dataReady', (pdfData: PDFData) => {
      try {
        // Extract text from all pages
        let text = '';

        if (pdfData.Pages) {
          for (const page of pdfData.Pages) {
            if (page.Texts) {
              for (const textItem of page.Texts) {
                if (textItem.R) {
                  for (const run of textItem.R) {
                    if (run.T) {
                      // Decode URI component (pdf2json encodes text)
                      text += decodeURIComponent(run.T) + ' ';
                    }
                  }
                }
              }
              text += '\n';
            }
          }
        }

        resolve(text);
      } catch (error) {
        reject(error);
      }
    });

    // Parse the buffer
    pdfParser.parseBuffer(buffer);
  });
}

/**
 * Extract structured resume data from text
 */
function extractResumeData(text: string): ResumeContent {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);

  return {
    contact: extractContact(text, lines),
    summary: extractSummary(text, lines),
    skills: extractSkills(text, lines),
    experience: extractExperience(text, lines),
    education: extractEducation(text, lines),
    projects: extractProjects(text, lines),
  };
}

/**
 * Extract contact information
 */
function extractContact(text: string, lines: string[]): ResumeContent['contact'] {
  const contact: ResumeContent['contact'] = {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
  };

  // Extract name (usually first line or prominent)
  if (lines.length > 0) {
    contact.name = lines[0];
  }

  // Extract professional title (usually second line, contains job-related keywords)
  // Look for title in first 5 lines, after name
  const titleKeywords = [
    'engineer', 'developer', 'designer', 'manager', 'director', 'analyst',
    'architect', 'consultant', 'specialist', 'lead', 'senior', 'junior',
    'associate', 'executive', 'administrator', 'coordinator', 'officer',
    'scientist', 'researcher', 'professor', 'instructor', 'teacher',
    'full-stack', 'frontend', 'backend', 'software', 'data', 'product',
    'marketing', 'sales', 'operations', 'finance', 'hr', 'human resources'
  ];
  
  for (let i = 1; i < Math.min(5, lines.length); i++) {
    const line = lines[i].toLowerCase();
    // Skip lines that look like contact info
    if (line.includes('@') || line.match(/\d{3}[-.\s]?\d{3}/) || line.includes('linkedin') || line.includes('github')) {
      continue;
    }
    // Check if line looks like a job title
    if (titleKeywords.some(keyword => line.includes(keyword))) {
      contact.title = lines[i];
      break;
    }
  }

  // Extract email
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) {
    contact.email = emailMatch[0];
  }

  // Extract phone
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  if (phoneMatch) {
    contact.phone = phoneMatch[0];
  }

  // Extract LinkedIn
  const linkedinMatch = text.match(/linkedin\.com\/in\/([\w-]+)/i);
  if (linkedinMatch) {
    contact.linkedin = `https://linkedin.com/in/${linkedinMatch[1]}`;
  }

  // Extract GitHub
  const githubMatch = text.match(/github\.com\/([\w-]+)/i);
  if (githubMatch) {
    contact.github = `https://github.com/${githubMatch[1]}`;
  }

  // Extract website
  const websiteMatch = text.match(/https?:\/\/(www\.)?[\w.-]+\.\w+/);
  if (websiteMatch && !websiteMatch[0].includes('linkedin') && !websiteMatch[0].includes('github')) {
    contact.website = websiteMatch[0];
  }

  // Extract location (look for city, state, country patterns)
  const locationMatch = text.match(/([A-Z][a-z]+(?:\s[A-Z][a-z]+)*),?\s*([A-Z]{2}|[A-Z][a-z]+)/);
  if (locationMatch) {
    contact.location = locationMatch[0];
  }

  return contact;
}

/**
 * Extract professional summary
 */
function extractSummary(text: string, lines: string[]): string {
  const summaryKeywords = ['summary', 'about', 'profile', 'objective', 'overview'];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (summaryKeywords.some(keyword => line.includes(keyword))) {
      // Found summary section, extract next few lines
      const summaryLines: string[] = [];
      for (let j = i + 1; j < lines.length && j < i + 10; j++) {
        const nextLine = lines[j];
        
        // Stop if we hit another section
        if (isSection(nextLine)) break;
        
        summaryLines.push(nextLine);
      }
      
      return summaryLines.join(' ').trim();
    }
  }

  return '';
}

/**
 * Extract skills
 */
function extractSkills(text: string, lines: string[]): ResumeContent['skills'] {
  const skills: ResumeContent['skills'] = {
    technical: [],
    languages: [],
    frameworks: [],
    tools: [],
    other: [],
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();

    if (line.includes('skill') || line.includes('technologies') || line.includes('expertise')) {
      // Found skills section
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j];

        // Stop if we hit another section
        if (isSection(nextLine)) break;

        // Parse skills (usually comma-separated or bullet points)
        const skillLine = nextLine.replace(/^[•\-*]\s*/, '');

        // Check if line contains a category (e.g., "Languages: Python, Java")
        const categoryMatch = skillLine.match(/^([^:]+):\s*(.+)$/);
        if (categoryMatch) {
          const category = categoryMatch[1].trim().toLowerCase();
          const skillsList = categoryMatch[2].split(/[,;]/).map(s => s.trim()).filter(s => s);

          // Map to appropriate category
          if (category.includes('language')) {
            skills.languages = [...(skills.languages || []), ...skillsList];
          } else if (category.includes('framework') || category.includes('libraries')) {
            skills.frameworks = [...(skills.frameworks || []), ...skillsList];
          } else if (category.includes('tool')) {
            skills.tools = [...(skills.tools || []), ...skillsList];
          } else {
            skills.technical = [...skills.technical, ...skillsList];
          }
        } else if (skillLine) {
          // Single line of skills - add to technical
          const skillsList = skillLine.split(/[,;]/).map(s => s.trim()).filter(s => s);
          if (skillsList.length > 0) {
            skills.technical = [...skills.technical, ...skillsList];
          }
        }
      }
      break;
    }
  }

  return skills;
}

/**
 * Extract work experience
 */
function extractExperience(text: string, lines: string[]): ResumeContent['experience'] {
  const experience: ResumeContent['experience'] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (line.includes('experience') || line.includes('employment') || line.includes('work history')) {
      // Found experience section
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let currentJob: any = null;
      
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j];
        
        // Stop if we hit another section
        if (isSection(nextLine)) break;
        
        // Check if this is a job title line (usually bold or prominent)
        const dateMatch = nextLine.match(/(\d{4})\s*[-–—]\s*(\d{4}|Present|Current)/i);
        
        if (dateMatch || (nextLine.length > 10 && !nextLine.startsWith('•') && !nextLine.startsWith('-'))) {
          // Save previous job if exists
          if (currentJob && currentJob.title) {
            experience.push(currentJob);
          }
          
          // Start new job
          currentJob = {
            id: uuidv4(),
            position: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: [],
          };
          
          // Try to parse the line
          if (dateMatch) {
            currentJob.startDate = dateMatch[1];
            currentJob.endDate = dateMatch[2];
            currentJob.current = /present|current/i.test(dateMatch[2]);
            
            // Title and company might be on the same line
            const beforeDate = nextLine.substring(0, dateMatch.index).trim();
            const parts = beforeDate.split(/\s+at\s+|\s+@\s+|\s+-\s+/i);
            if (parts.length >= 2) {
              currentJob.position = parts[0].trim();
              currentJob.company = parts[1].trim();
            } else {
              currentJob.position = beforeDate;
            }
          } else {
            // Parse title/company from line
            const parts = nextLine.split(/\s+at\s+|\s+@\s+|\s+-\s+/i);
            if (parts.length >= 2) {
              currentJob.position = parts[0].trim();
              currentJob.company = parts[1].trim();
            } else {
              currentJob.position = nextLine;
            }
          }
        } else if (currentJob && (nextLine.startsWith('•') || nextLine.startsWith('-') || nextLine.startsWith('*'))) {
          // This is a bullet point description
          const description = nextLine.replace(/^[•\-*]\s*/, '').trim();
          if (description) {
            currentJob.description.push(description);
          }
        } else if (currentJob && nextLine && !dateMatch) {
          // Might be company name or location
          if (!currentJob.company) {
            currentJob.company = nextLine;
          } else if (!currentJob.location && nextLine.length < 50) {
            currentJob.location = nextLine;
          }
        }
      }
      
      // Save last job
      if (currentJob && currentJob.position) {
        experience.push(currentJob);
      }
      
      break;
    }
  }

  return experience;
}

/**
 * Extract education
 */
function extractEducation(text: string, lines: string[]): ResumeContent['education'] {
  const education: ResumeContent['education'] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (line.includes('education')) {
      // Found education section
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let currentEdu: any = null;
      
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j];
        
        // Stop if we hit another section
        if (isSection(nextLine)) break;
        
        // Check for degree keywords
        const degreeMatch = nextLine.match(/(Bachelor|Master|PhD|B\.S\.|M\.S\.|B\.A\.|M\.A\.|Associate)/i);
        const yearMatch = nextLine.match(/\b(19|20)\d{2}\b/);
        
        if (degreeMatch || yearMatch) {
          // Save previous education if exists
          if (currentEdu && currentEdu.degree) {
            education.push(currentEdu);
          }
          
          // Start new education entry
          currentEdu = {
            id: uuidv4(),
            degree: '',
            institution: '',
            location: '',
            startDate: '',
            endDate: '',
            gpa: '',
          };
          
          if (degreeMatch) {
            currentEdu.degree = nextLine;
          }
          
          if (yearMatch) {
            currentEdu.endDate = yearMatch[0];
          }
        } else if (currentEdu && nextLine && !nextLine.startsWith('•')) {
          // Might be institution name
          if (!currentEdu.institution) {
            currentEdu.institution = nextLine;
          } else if (!currentEdu.location && nextLine.length < 50) {
            currentEdu.location = nextLine;
          }
        }
      }
      
      // Save last education
      if (currentEdu && currentEdu.degree) {
        education.push(currentEdu);
      }
      
      break;
    }
  }

  return education;
}

/**
 * Extract projects
 */
function extractProjects(text: string, lines: string[]): ResumeContent['projects'] {
  const projects: ResumeContent['projects'] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (line.includes('project')) {
      // Found projects section
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let currentProject: any = null;
      
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j];
        
        // Stop if we hit another section or end
        if (isSection(nextLine) || j > i + 50) break;
        
        // Check if this looks like a project title
        if (nextLine && !nextLine.startsWith('•') && !nextLine.startsWith('-') && nextLine.length > 5) {
          // Save previous project if exists
          if (currentProject && currentProject.name) {
            projects.push(currentProject);
          }
          
          // Start new project
          currentProject = {
            id: uuidv4(),
            name: nextLine,
            description: '',
            technologies: [],
            link: '',
          };
        } else if (currentProject && (nextLine.startsWith('•') || nextLine.startsWith('-'))) {
          // This is a description bullet
          const desc = nextLine.replace(/^[•\-*]\s*/, '').trim();
          if (desc) {
            currentProject.description += (currentProject.description ? ' ' : '') + desc;
          }
        } else if (currentProject && nextLine.includes('http')) {
          // This is a link
          const urlMatch = nextLine.match(/https?:\/\/[^\s]+/);
          if (urlMatch) {
            currentProject.link = urlMatch[0];
          }
        }
      }
      
      // Save last project
      if (currentProject && currentProject.name) {
        projects.push(currentProject);
      }
      
      break;
    }
  }

  return projects;
}

/**
 * Check if a line is a section header
 */
function isSection(line: string): boolean {
  const sectionKeywords = [
    'experience', 'education', 'skills', 'projects', 'summary',
    'about', 'profile', 'objective', 'certifications', 'awards',
    'publications', 'languages', 'interests', 'references'
  ];
  
  const lowerLine = line.toLowerCase();
  return sectionKeywords.some(keyword => lowerLine === keyword || lowerLine === keyword + 's');
}

