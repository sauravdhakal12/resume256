// Encryption types
export interface EncryptedData {
  ciphertext: string; // base64 encoded encrypted data
  iv: string; // base64 encoded initialization vector
}

// Database types
export interface Resume {
  id: string;
  owner_id: string; // Unique identifier of the resume owner (GitHub user ID or UUID for email auth)
  title: string; // Plain text OR base64 encrypted data (if is_encrypted=true)
  content: ResumeContent | string; // ResumeContent object OR base64 encrypted string (if is_encrypted=true)
  title_iv?: string; // IV for encrypted title (only present if is_encrypted=true)
  content_iv?: string; // IV for encrypted content (only present if is_encrypted=true)
  created_at: Date;
  updated_at: Date;
  is_archived: boolean;
  is_public: boolean;
  private_token: string;
  parent_resume_id: string | null;
  theme: ResumeTheme;
  is_encrypted?: boolean; // Flag to indicate if resume is encrypted
  is_shareable?: boolean; // Flag to indicate if resume uses per-resume key for sharing
  view_count?: number; // Number of times the resume has been viewed
}

// Resume content structure
export interface ResumeContent {
  contact: ContactInfo;
  summary: string;
  experience: Experience[];
  skills: Skills;
  education: Education[];
  projects: Project[];
}

export interface ContactInfo {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
  technologies?: string[];
}

export interface Skills {
  technical: string[];
  languages?: string[];
  frameworks?: string[];
  tools?: string[];
  other?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  gpa?: string;
  achievements?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  highlights?: string[];
}

// API types
export interface CreateResumeRequest {
  title?: string; // Optional for encrypted resumes
  content?: ResumeContent; // Optional for encrypted resumes
  encryptedTitle?: EncryptedData; // For encrypted resumes
  encryptedContent?: EncryptedData; // For encrypted resumes
  parentResumeId?: string;
  theme?: ResumeTheme;
  isEncrypted?: boolean;
  isShareable?: boolean; // Whether to use per-resume encryption key
}

export interface UpdateResumeRequest {
  title?: string;
  content?: ResumeContent;
  encryptedTitle?: EncryptedData;
  encryptedContent?: EncryptedData;
  isArchived?: boolean;
  isPublic?: boolean;
  isShareable?: boolean;
  theme?: ResumeTheme;
  isEncrypted?: boolean;
}

export interface ResumeListItem {
  id: string;
  owner_id: string; // Unique identifier of the resume owner (GitHub user ID or UUID for email auth)
  title: string;
  title_iv?: string; // IV for encrypted title (only present if is_encrypted=true)
  created_at: Date;
  updated_at: Date;
  is_archived: boolean;
  is_public: boolean;
  private_token: string;
  parent_resume_id: string | null;
  theme: ResumeTheme;
  is_encrypted?: boolean;
  is_shareable?: boolean; // Whether resume uses per-resume encryption key
  view_count?: number; // Number of times the resume has been viewed
}

// Note: ResumeListItem is used for both encrypted and unencrypted resumes
// When is_encrypted=true, title contains base64 encrypted data and title_iv contains the IV

// Share link types
export interface ShareLink {
  id: string;
  resume_id: string;
  token: string;
  label: string | null;
  created_at: Date;
}

// Theme types
export type ResumeTheme = 'professional' | 'modern' | 'minimal' | 'creative' | 'executive' | 'technical' | 'compact' | 'cyberpunk' | 'anime' | 'retro' | 'neon' | 'corporate' | 'consulting' | 'academic' | 'startup' | 'classicats' | 'sidebarpro' | 'amazonlp' | 'googleswe' | 'atsoptimized' | 'hybridats' | 'metrics' | 'simpleats';

export interface ThemeConfig {
  name: string;
  description: string;
  primaryColor: string;
  fontFamily: string;
}

