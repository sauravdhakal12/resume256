// Encryption types
export interface EncryptedData {
  ciphertext: string; // base64 encoded encrypted data
  iv: string; // base64 encoded initialization vector
}

// Database types
export interface Resume {
  id: string;
  owner_id: string; // Unique identifier of the resume owner (GitHub user ID or UUID for email auth)
  title: string; // Base64 encrypted ciphertext
  content: string; // Base64 encrypted ciphertext
  title_iv: string; // IV for encrypted title
  content_iv: string; // IV for encrypted content
  created_at: Date;
  updated_at: Date;
  is_archived: boolean;
  is_public: boolean;
  private_token: string;
  parent_resume_id: string | null;
  theme: ResumeTheme;
  color_scheme: string | null; // Color scheme ID for templates that support customization
  animation_enabled: boolean; // Whether animations are enabled for this resume preview
  is_shareable: boolean; // Whether resume uses per-resume key for sharing
  view_count: number; // Number of times the resume has been viewed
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

// Profile photo data for supported templates
export interface ProfilePhoto {
  data: string; // Base64-encoded image data (data URL format)
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  width?: number; // Original width for aspect ratio
  height?: number; // Original height for aspect ratio
}

export interface ContactInfo {
  name: string;
  title?: string; // Professional title/headline (e.g., "Senior Software Engineer")
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  profilePhoto?: ProfilePhoto; // Optional profile photo (only for templates that support it)
  videoUrl?: string; // Optional video introduction URL (YouTube, Vimeo, Loom, etc.)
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
  teamSize?: number;
  companyUrl?: string;
  appSize?: string;
  projectUrl?: string;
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
  encryptedTitle: EncryptedData;
  encryptedContent: EncryptedData;
  parentResumeId?: string;
  theme?: ResumeTheme;
  colorScheme?: string;
  animationEnabled?: boolean;
  isShareable?: boolean; // Whether to use per-resume encryption key
}

export interface UpdateResumeRequest {
  encryptedTitle?: EncryptedData;
  encryptedContent?: EncryptedData;
  isArchived?: boolean;
  isPublic?: boolean;
  isShareable?: boolean;
  theme?: ResumeTheme;
  colorScheme?: string;
  animationEnabled?: boolean;
}

export interface ResumeListItem {
  id: string;
  owner_id: string; // Unique identifier of the resume owner (GitHub user ID or UUID for email auth)
  title: string; // Base64 encrypted ciphertext
  title_iv: string; // IV for encrypted title
  content: string; // Base64 encrypted ciphertext
  content_iv: string; // IV for encrypted content
  created_at: Date;
  updated_at: Date;
  is_archived: boolean;
  is_public: boolean;
  private_token: string;
  parent_resume_id: string | null;
  theme: ResumeTheme;
  color_scheme: string | null; // Color scheme ID for templates that support customization
  animation_enabled: boolean; // Whether animations are enabled for this resume preview
  is_shareable: boolean; // Whether resume uses per-resume encryption key
  view_count: number; // Number of times the resume has been viewed
}

// Share link types
export interface ShareLink {
  id: string;
  resume_id: string;
  token: string;
  label: string | null;
  created_at: Date;
}

// Theme types
export type ResumeTheme = 'professional' | 'modern' | 'minimal' | 'creative' | 'executive' | 'technical' | 'compact' | 'cyberpunk' | 'corporate' | 'consulting' | 'academic' | 'classicats' | 'sidebarpro' | 'leadership' | 'faaangswe' | 'atsoptimized' | 'hybridats' | 'metrics' | 'simpleats' | 'impact';

export interface ThemeConfig {
  name: string;
  description: string;
  primaryColor: string;
  fontFamily: string;
}

