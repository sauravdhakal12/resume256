import { ResumeContent, ResumeTheme } from '@/lib/types';

export interface WizardStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  optional?: boolean;
}

export interface StepComponentProps {
  content: ResumeContent;
  onUpdate: (content: ResumeContent) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
  theme?: ResumeTheme;
  colorScheme?: string;
  animationEnabled?: boolean;
  onThemeChange?: (theme: ResumeTheme) => void;
  onColorSchemeChange?: (colorScheme: string) => void;
  onAnimationEnabledChange?: (enabled: boolean) => void;
  tipsOpen?: boolean;
  setTipsOpen?: (open: boolean) => void;
  selectedItemId?: string;
  onAddItem?: (sectionType: 'experience' | 'education' | 'projects') => void;
}

export type StepId = 'contact' | 'summary' | 'skills' | 'experience' | 'education' | 'projects' | 'style';

