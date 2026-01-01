'use client';

import { useState, useEffect, useCallback } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { WizardStep, StepId } from './types';
import ProgressTracker from './components/ProgressTracker';
import VerticalProgressTracker from './components/VerticalProgressTracker';
import ContactStep from './steps/ContactStep';
import SummaryStep from './steps/SummaryStep';
import SkillsStep from './steps/SkillsStep';
import ExperienceStep from './steps/ExperienceStep';
import EducationStep from './steps/EducationStep';
import ProjectsStep from './steps/ProjectsStep';
import StyleStep from './steps/StyleStep';
import LiveResumePreview from '@/features/resume/components/editor/preview/LiveResumePreview';
import { demoResumeContent } from '@/features/resume/data/demo-personas';
import { wizardTips } from './data/wizardTips';
import { v4 as uuidv4 } from 'uuid';

interface ResumeWizardProps {
  initialContent?: ResumeContent;
  initialTheme?: ResumeTheme;
  initialColorScheme?: string;
  initialAnimationEnabled?: boolean;
  onChange?: (content: ResumeContent) => void;
  onThemeChange?: (theme: ResumeTheme) => void;
  onColorSchemeChange?: (colorScheme: string) => void;
  onAnimationEnabledChange?: (enabled: boolean) => void;
  onStepChange?: (stepIndex: number) => void;
  onComplete?: (content: ResumeContent, theme: ResumeTheme, colorScheme: string, animationEnabled: boolean) => void;
  layout?: 'horizontal' | 'vertical';
}

const WIZARD_STEPS: WizardStep[] = [
  {
    id: 'contact',
    title: 'Contact',
    description: 'Let employers know how to reach you',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    id: 'summary',
    title: 'Summary',
    description: 'Tell your professional story in a few sentences',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'skills',
    title: 'Skills',
    description: 'Showcase your technical and professional skills',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    id: 'experience',
    title: 'Work',
    description: 'Detail your professional background',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'education',
    title: 'Education',
    description: 'Add your academic credentials',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Highlight your personal or portfolio projects',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 'style',
    title: 'Style',
    description: 'Choose a template and customize your resume style',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
];

// Helper function to check if resume content is empty
function isResumeContentEmpty(content: ResumeContent): boolean {
  return (
    !content.contact.name &&
    !content.contact.profilePhoto &&
    !content.summary &&
    content.experience.length === 0 &&
    content.education.length === 0 &&
    content.projects.length === 0 &&
    content.skills.technical.length === 0 &&
    (!content.skills.frameworks || content.skills.frameworks.length === 0) &&
    (!content.skills.tools || content.skills.tools.length === 0) &&
    (!content.skills.other || content.skills.other.length === 0) &&
    (!content.skills.languages || content.skills.languages.length === 0)
  );
}

// Helper function to get icon for each section's tips
function getTipsIcon(stepId: string) {
  switch (stepId) {
    case 'contact':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      );
    case 'summary':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      );
    case 'skills':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
        </svg>
      );
    case 'experience':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
      );
    case 'education':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
        </svg>
      );
    case 'projects':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      );
    case 'style':
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
  }
}

export default function ResumeWizard({
  initialContent,
  initialTheme = 'professional',
  initialColorScheme = 'default',
  initialAnimationEnabled = true,
  onChange,
  onThemeChange,
  onColorSchemeChange,
  onAnimationEnabledChange,
  onStepChange,
  onComplete,
  layout = 'horizontal',
}: ResumeWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [theme, setTheme] = useState<ResumeTheme>(initialTheme);
  const [colorScheme, setColorScheme] = useState<string>(initialColorScheme);
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(initialAnimationEnabled);
  const [tipsOpen, setTipsOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(undefined);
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

  // Note: initialContent is only used for initial state.
  // If parent needs to update content after mount, use the key prop to remount the wizard.
  // This prevents circular dependencies where onChange updates parent state that flows back as initialContent.

  // Auto-save to parent component
  const onChangeRef = useCallback((newContent: ResumeContent) => {
    onChange?.(newContent);
  }, [onChange]);

  useEffect(() => {
    onChangeRef(content);
  }, [content, onChangeRef]);

  // Notify parent of theme changes
  useEffect(() => {
    onThemeChange?.(theme);
  }, [theme, onThemeChange]);

  // Notify parent of color scheme changes
  useEffect(() => {
    onColorSchemeChange?.(colorScheme);
  }, [colorScheme, onColorSchemeChange]);

  // Notify parent of animation toggle changes
  useEffect(() => {
    onAnimationEnabledChange?.(animationEnabled);
  }, [animationEnabled, onAnimationEnabledChange]);

  // Notify parent of step changes
  useEffect(() => {
    onStepChange?.(currentStepIndex);
  }, [currentStepIndex, onStepChange]);

  const handleUpdate = useCallback((newContent: ResumeContent) => {
    setContent(newContent);
  }, []);

  const handleThemeChange = useCallback((newTheme: ResumeTheme) => {
    setTheme(newTheme);
  }, []);

  const handleColorSchemeChange = useCallback((newColorScheme: string) => {
    setColorScheme(newColorScheme);
  }, []);

  const handleAnimationEnabledChange = useCallback((enabled: boolean) => {
    setAnimationEnabled(enabled);
  }, []);

  const handleNext = useCallback(() => {
    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, currentStepIndex]));

    if (currentStepIndex < WIZARD_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Wizard complete - pass content, theme, colorScheme, and animation preference
      onComplete?.(content, theme, colorScheme, animationEnabled);
    }
  }, [currentStepIndex, content, theme, colorScheme, animationEnabled, onComplete]);

  const handleBack = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const handleStepClick = useCallback((index: number) => {
    setCurrentStepIndex(index);
    setSelectedItemId(undefined);
  }, []);

  const handleItemClick = useCallback((stepIndex: number, itemId: string) => {
    setCurrentStepIndex(stepIndex);
    setSelectedItemId(itemId);
  }, []);

  const handleAddItem = useCallback((sectionType: 'experience' | 'education' | 'projects') => {
    let newId: string;
    let newContent: ResumeContent;

    switch (sectionType) {
      case 'experience':
        newId = uuidv4();
        newContent = {
          ...content,
          experience: [
            ...content.experience,
            {
              id: newId,
              company: '',
              position: '',
              location: '',
              startDate: '',
              endDate: '',
              current: false,
              description: [''],
              technologies: [],
            },
          ],
        };
        break;
      case 'education':
        newId = uuidv4();
        newContent = {
          ...content,
          education: [
            ...content.education,
            {
              id: newId,
              institution: '',
              degree: '',
              field: '',
              location: '',
              startDate: '',
              endDate: '',
              gpa: '',
              achievements: [],
            },
          ],
        };
        break;
      case 'projects':
        newId = uuidv4();
        newContent = {
          ...content,
          projects: [
            ...content.projects,
            {
              id: newId,
              name: '',
              description: '',
              technologies: [],
              link: '',
              github: '',
              highlights: [],
            },
          ],
        };
        break;
    }

    setContent(newContent);
    setSelectedItemId(newId);

    // Navigate to the appropriate step
    const stepIndex = WIZARD_STEPS.findIndex(s => s.id === sectionType);
    if (stepIndex !== -1) {
      setCurrentStepIndex(stepIndex);
    }
  }, [content]);

  const handleReorderItems = useCallback((
    sectionType: 'experience' | 'education' | 'projects',
    reorderedIds: string[]
  ) => {
    let newContent: ResumeContent;

    switch (sectionType) {
      case 'experience': {
        const reordered = reorderedIds
          .map(id => content.experience.find(exp => exp.id === id))
          .filter(Boolean) as typeof content.experience;
        newContent = { ...content, experience: reordered };
        break;
      }
      case 'education': {
        const reordered = reorderedIds
          .map(id => content.education.find(edu => edu.id === id))
          .filter(Boolean) as typeof content.education;
        newContent = { ...content, education: reordered };
        break;
      }
      case 'projects': {
        const reordered = reorderedIds
          .map(id => content.projects.find(proj => proj.id === id))
          .filter(Boolean) as typeof content.projects;
        newContent = { ...content, projects: reordered };
        break;
      }
    }

    setContent(newContent);
  }, [content]);

  const renderStep = (tipsOpen?: boolean, setTipsOpen?: (open: boolean) => void) => {
    const stepId = WIZARD_STEPS[currentStepIndex].id as StepId;
    const isFirst = currentStepIndex === 0;
    const isLast = currentStepIndex === WIZARD_STEPS.length - 1;

    const stepProps = {
      content,
      onUpdate: handleUpdate,
      onNext: handleNext,
      onBack: handleBack,
      isFirst,
      isLast,
      theme,
      colorScheme,
      animationEnabled,
      onThemeChange: handleThemeChange,
      onColorSchemeChange: handleColorSchemeChange,
      onAnimationEnabledChange: handleAnimationEnabledChange,
      tipsOpen,
      setTipsOpen,
      selectedItemId,
      onAddItem: handleAddItem,
    };

    switch (stepId) {
      case 'contact':
        return <ContactStep {...stepProps} />;
      case 'summary':
        return <SummaryStep {...stepProps} />;
      case 'skills':
        return <SkillsStep {...stepProps} />;
      case 'experience':
        return <ExperienceStep {...stepProps} />;
      case 'education':
        return <EducationStep {...stepProps} />;
      case 'projects':
        return <ProjectsStep {...stepProps} />;
      case 'style':
        return <StyleStep {...stepProps} />;
      default:
        return null;
    }
  };

  if (layout === 'vertical') {
    return (
      <>
        {/* Vertical Progress Tracker - Fixed Left Sidebar */}
        <div className="fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg z-20">
          <VerticalProgressTracker
            steps={WIZARD_STEPS}
            currentStepIndex={currentStepIndex}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
            content={content}
            selectedItemId={selectedItemId}
            onItemClick={handleItemClick}
            onAddItem={handleAddItem}
            onReorderItems={handleReorderItems}
          />
        </div>

        {/* Main Content Area - Split into Forms (left) and Preview (right) */}
        <div className="h-full overflow-hidden flex">
          {/* Left Column - Step Content Forms (50%) */}
          <div className="w-1/2 h-full overflow-hidden">
            {renderStep(tipsOpen, setTipsOpen)}
          </div>

          {/* Right Column - Live Preview (50%) */}
          <div className="w-1/2 h-full border-l border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 overflow-hidden">
            <div className="h-full flex flex-col">
              {/* Preview Header */}
              <div className="flex-shrink-0 px-6 py-4 bg-gradient-to-r from-brand-accent-hover to-brand-primary-hover border-b border-brand-accent-hover">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Live Preview
                      </h3>
                      <p className="text-xs text-brand-accent/10 mt-0.5">
                        Updates in real-time as you fill in the form
                      </p>
                    </div>
                  </div>
                  {/* Tips Button */}
                  {(() => {
                    const currentStepId = WIZARD_STEPS[currentStepIndex].id;
                    const tips = wizardTips[currentStepId] || [];
                    return tips.length > 0 ? (
                      <button
                        onClick={() => setTipsOpen(!tipsOpen)}
                        className="
                          flex items-center gap-2 px-4 py-2.5
                          bg-white/15 hover:bg-white/25 active:bg-white/30
                          text-white rounded-lg transition-all duration-200
                          group border border-white/20 hover:border-white/40
                          shadow-lg hover:shadow-xl
                          font-normal text-sm
                          hover:scale-105 active:scale-95
                        "
                        aria-label={`View ${tips.length} tips for this step`}
                        title={`View ${tips.length} tips for this step`}
                      >
                        {getTipsIcon(currentStepId)}
                        <span className="font-bold">{tips.length} Tips</span>
                        <svg className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ) : null;
                  })()}
                </div>
              </div>

              {/* Preview Content */}
              <div className="flex-1 overflow-auto">
                <div className="h-full w-full">
                  <div className="h-full w-full bg-white shadow-2xl overflow-hidden">
                    <LiveResumePreview
                      content={isResumeContentEmpty(content) ? demoResumeContent : content}
                      theme={theme}
                      colorScheme={colorScheme}
                      animationEnabled={animationEnabled}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Horizontal Progress Tracker */}
      <ProgressTracker
        steps={WIZARD_STEPS}
        currentStepIndex={currentStepIndex}
        completedSteps={completedSteps}
        onStepClick={handleStepClick}
      />

      {/* Current Step */}
      <div className="flex-1 overflow-hidden">
        {renderStep()}
      </div>
    </div>
  );
}

