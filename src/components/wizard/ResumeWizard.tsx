'use client';

import { useState, useEffect, useCallback } from 'react';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { WizardStep, StepId } from './types';
import ProgressTracker from './ProgressTracker';
import VerticalProgressTracker from './VerticalProgressTracker';
import ContactStep from './steps/ContactStep';
import SummaryStep from './steps/SummaryStep';
import SkillsStep from './steps/SkillsStep';
import ExperienceStep from './steps/ExperienceStep';
import EducationStep from './steps/EducationStep';
import ProjectsStep from './steps/ProjectsStep';
import StyleStep from './steps/StyleStep';
import LiveResumePreview from '@/components/editor/LiveResumePreview';
import { demoResumeContent } from '@/lib/demo-resumes';
import { wizardTips } from './wizardTips';

interface ResumeWizardProps {
  initialContent?: ResumeContent;
  initialTheme?: ResumeTheme;
  initialColorScheme?: string;
  onChange?: (content: ResumeContent) => void;
  onThemeChange?: (theme: ResumeTheme) => void;
  onColorSchemeChange?: (colorScheme: string) => void;
  onStepChange?: (stepIndex: number) => void;
  onComplete?: (content: ResumeContent, theme: ResumeTheme, colorScheme: string) => void;
  layout?: 'horizontal' | 'vertical';
}

const WIZARD_STEPS: WizardStep[] = [
  {
    id: 'contact',
    title: 'Contact',
    description: 'Let employers know how to reach you',
    icon: null,
  },
  {
    id: 'summary',
    title: 'Summary',
    description: 'Tell your professional story in a few sentences',
    icon: null,
  },
  {
    id: 'skills',
    title: 'Skills',
    description: 'Showcase your technical and professional skills',
    icon: null,
  },
  {
    id: 'experience',
    title: 'Work Experience',
    description: 'Detail your professional background',
    icon: null,
  },
  {
    id: 'education',
    title: 'Education',
    description: 'Add your academic credentials',
    icon: null,
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Highlight your personal or portfolio projects',
    icon: null,
  },
  {
    id: 'style',
    title: 'Style',
    description: 'Choose a template and customize your resume style',
    icon: null,
  },
];

// Helper function to check if resume content is empty
function isResumeContentEmpty(content: ResumeContent): boolean {
  return (
    !content.contact.name &&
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

export default function ResumeWizard({
  initialContent,
  initialTheme = 'professional',
  initialColorScheme = 'default',
  onChange,
  onThemeChange,
  onColorSchemeChange,
  onStepChange,
  onComplete,
  layout = 'horizontal',
}: ResumeWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [theme, setTheme] = useState<ResumeTheme>(initialTheme);
  const [colorScheme, setColorScheme] = useState<string>(initialColorScheme);
  const [tipsOpen, setTipsOpen] = useState(false);
  const [content, setContent] = useState<ResumeContent>(
    initialContent || {
      contact: {
        name: '',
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

  const handleNext = useCallback(() => {
    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, currentStepIndex]));

    if (currentStepIndex < WIZARD_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Wizard complete - pass content, theme, and colorScheme
      onComplete?.(content, theme, colorScheme);
    }
  }, [currentStepIndex, content, theme, colorScheme, onComplete]);

  const handleBack = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const handleStepClick = useCallback((index: number) => {
    setCurrentStepIndex(index);
  }, []);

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
      onThemeChange: handleThemeChange,
      onColorSchemeChange: handleColorSchemeChange,
      tipsOpen,
      setTipsOpen,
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
              <div className="flex-shrink-0 px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 border-b border-purple-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Live Preview
                      </h3>
                      <p className="text-xs text-purple-100 mt-0.5">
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
                          font-medium text-sm
                          hover:scale-105 active:scale-95
                        "
                        aria-label={`View ${tips.length} tips for this step`}
                        title={`View ${tips.length} tips for this step`}
                      >
                        <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-semibold">{tips.length} Tips</span>
                        <svg className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ) : null;
                  })()}
                </div>
              </div>

              {/* Preview Content */}
              <div className="flex-1 overflow-auto p-6">
                <div className="max-w-3xl mx-auto">
                  <div className="aspect-[8.5/11] bg-white shadow-2xl rounded-lg overflow-hidden">
                    <LiveResumePreview
                      content={isResumeContentEmpty(content) ? demoResumeContent : content}
                      theme={theme}
                      colorScheme={colorScheme}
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

