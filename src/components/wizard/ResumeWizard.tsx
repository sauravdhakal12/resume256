'use client';

import { useState, useEffect, useCallback } from 'react';
import { ResumeContent } from '@/lib/types';
import { WizardStep, StepId } from './types';
import ProgressTracker from './ProgressTracker';
import VerticalProgressTracker from './VerticalProgressTracker';
import ContactStep from './steps/ContactStep';
import SummaryStep from './steps/SummaryStep';
import SkillsStep from './steps/SkillsStep';
import ExperienceStep from './steps/ExperienceStep';
import EducationStep from './steps/EducationStep';
import ProjectsStep from './steps/ProjectsStep';

interface ResumeWizardProps {
  initialContent?: ResumeContent;
  onChange?: (content: ResumeContent) => void;
  onComplete?: (content: ResumeContent) => void;
  layout?: 'horizontal' | 'vertical';
}

const WIZARD_STEPS: WizardStep[] = [
  {
    id: 'contact',
    title: 'Contact Information',
    description: 'Let employers know how to reach you',
    icon: null,
  },
  {
    id: 'summary',
    title: 'Professional Summary',
    description: 'Tell your professional story in a few sentences',
    icon: null,
    optional: true,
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
    optional: true,
  },
];

export default function ResumeWizard({
  initialContent,
  onChange,
  onComplete,
  layout = 'horizontal',
}: ResumeWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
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

  // Auto-save to parent component
  useEffect(() => {
    onChange?.(content);
  }, [content, onChange]);

  const handleUpdate = useCallback((newContent: ResumeContent) => {
    setContent(newContent);
  }, []);

  const handleNext = useCallback(() => {
    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, currentStepIndex]));

    if (currentStepIndex < WIZARD_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Wizard complete
      onComplete?.(content);
    }
  }, [currentStepIndex, content, onComplete]);

  const handleBack = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const handleStepClick = useCallback((index: number) => {
    setCurrentStepIndex(index);
  }, []);

  const renderStep = () => {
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
      default:
        return null;
    }
  };

  if (layout === 'vertical') {
    return (
      <div className="flex h-full gap-6">
        {/* Vertical Progress Tracker - Left Sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 rounded-l-xl">
          <VerticalProgressTracker
            steps={WIZARD_STEPS}
            currentStepIndex={currentStepIndex}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
          />
        </div>

        {/* Mobile: Compact Horizontal Tracker */}
        <div className="lg:hidden w-full">
          <ProgressTracker
            steps={WIZARD_STEPS}
            currentStepIndex={currentStepIndex}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
          />
        </div>

        {/* Current Step Content */}
        <div className="flex-1 overflow-hidden">
          {renderStep()}
        </div>
      </div>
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

