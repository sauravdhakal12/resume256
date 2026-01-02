import { useState, useEffect, useCallback } from 'react';
import { ResumeContent, Experience, Education, Project, ProfilePhoto } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface UseResumeContentProps {
  initialContent?: ResumeContent;
  onChange?: (content: ResumeContent) => void;
}

export function useResumeContent({ initialContent, onChange }: UseResumeContentProps) {
  const [content, setContent] = useState<ResumeContent>(
    initialContent || {
      contact: {
        name: '',
        title: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        website: '',
      },
      summary: '',
      experience: [],
      skills: {
        technical: [],
        languages: [],
        frameworks: [],
        tools: [],
        other: [],
      },
      education: [],
      projects: [],
    }
  );

  // Sync internal state with initialContent prop changes
  useEffect(() => {
    if (initialContent) {
      setContent(initialContent);
    }
  }, [initialContent]);

  const updateContent = useCallback((newContent: ResumeContent) => {
    setContent(newContent);
    onChange?.(newContent);
  }, [onChange]);

  const updateContact = useCallback((field: string, value: string) => {
    setContent(prev => {
      const newContent = {
        ...prev,
        contact: { ...prev.contact, [field]: value },
      };
      onChange?.(newContent);
      return newContent;
    });
  }, [onChange]);

  const updateProfilePhoto = useCallback((photo: ProfilePhoto | undefined) => {
    setContent(prev => {
      const newContent = {
        ...prev,
        contact: { ...prev.contact, profilePhoto: photo },
      };
      onChange?.(newContent);
      return newContent;
    });
  }, [onChange]);

  const updateSummary = useCallback((summary: string) => {
    setContent(prev => {
      const newContent = { ...prev, summary };
      onChange?.(newContent);
      return newContent;
    });
  }, [onChange]);

  return {
    content,
    updateContent,
    updateContact,
    updateProfilePhoto,
    updateSummary,
  };
}
