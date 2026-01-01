/**
 * JSON Export/Import Utilities for Resume256
 * 
 * Standardized JSON format for exporting and importing resumes.
 * This maintains compatibility within the Resume256 system.
 */

import { ResumeContent, ResumeTheme } from '@/lib/types';

export interface Resume256JsonExport {
  version: string; // Format version for future compatibility
  exportDate: string; // ISO timestamp
  resume: {
    title: string;
    content: ResumeContent;
    theme: ResumeTheme;
    colorScheme: string | null;
  };
}

/**
 * Validates Resume256 JSON format
 */
export function validateResume256Json(data: unknown): { 
  valid: boolean; 
  error?: string;
  data?: Resume256JsonExport;
} {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid JSON format' };
  }

  const json = data as Record<string, unknown>;

  // Check version
  if (!json.version || typeof json.version !== 'string') {
    return { valid: false, error: 'Missing or invalid version field' };
  }

  // Check export date
  if (!json.exportDate || typeof json.exportDate !== 'string') {
    return { valid: false, error: 'Missing or invalid export date' };
  }

  // Check resume object
  if (!json.resume || typeof json.resume !== 'object') {
    return { valid: false, error: 'Missing resume data' };
  }

  const resume = json.resume as Record<string, unknown>;

  // Check required fields
  if (!resume.title || typeof resume.title !== 'string') {
    return { valid: false, error: 'Missing or invalid title' };
  }

  if (!resume.content || typeof resume.content !== 'object') {
    return { valid: false, error: 'Missing or invalid content' };
  }

  const content = resume.content as Record<string, unknown>;

  // Validate content structure
  if (!content.contact || typeof content.contact !== 'object') {
    return { valid: false, error: 'Missing or invalid contact information' };
  }

  if (!Array.isArray(content.experience)) {
    return { valid: false, error: 'Missing or invalid experience array' };
  }

  if (!Array.isArray(content.education)) {
    return { valid: false, error: 'Missing or invalid education array' };
  }

  if (!content.skills || typeof content.skills !== 'object') {
    return { valid: false, error: 'Missing or invalid skills' };
  }

  if (!Array.isArray(content.projects)) {
    return { valid: false, error: 'Missing or invalid projects array' };
  }

  // Validate theme if present
  if (resume.theme && typeof resume.theme !== 'string') {
    return { valid: false, error: 'Invalid theme' };
  }

  return { 
    valid: true, 
    data: json as unknown as Resume256JsonExport 
  };
}

/**
 * Creates a Resume256 JSON export from resume data
 */
export function createResume256Json(
  title: string,
  content: ResumeContent,
  theme: ResumeTheme,
  colorScheme: string | null
): Resume256JsonExport {
  return {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    resume: {
      title,
      content,
      theme,
      colorScheme,
    },
  };
}

/**
 * Downloads JSON data as a file
 */
export function downloadJson(data: Resume256JsonExport, filename: string) {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.json') ? filename : `${filename}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Parses and validates uploaded JSON file
 */
export async function parseJsonFile(file: File): Promise<{
  success: boolean;
  error?: string;
  data?: Resume256JsonExport;
}> {
  try {
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: 'File size must be less than 5MB' };
    }

    const text = await file.text();
    const json = JSON.parse(text);
    
    const validation = validateResume256Json(json);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    return { success: true, data: validation.data };
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { success: false, error: 'Invalid JSON format' };
    }
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to parse file' 
    };
  }
}
