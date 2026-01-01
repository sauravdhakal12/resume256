'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ResumeContent, ResumeTheme, ResumeListItem } from '@/lib/types';
import { TEMPLATE_COLOR_CONFIGS } from '@/features/resume/schemes/resume-colors';

interface ResumesViewState {
  includeArchived: boolean;
  activeTab?: 'all' | 'archived';
  scrollPosition?: number;
  resumes: ResumeListItem[];
  loading: boolean;
  hasExistingResumes: boolean;
  checkingResumes: boolean;
  lastFetchKey?: string; // Track fetch parameters to know when to refetch
}

interface CreateNewViewState {
  title: string;
  theme: ResumeTheme;
  colorScheme: string;
  animationEnabled: boolean;
  previewContent: ResumeContent | null;
  importedContent: ResumeContent | null;
  showImportNotice: boolean;
  activeTab: 'editor' | 'preview';
}

interface DashboardState {
  resumesView: ResumesViewState;
  createNewView: CreateNewViewState;
  sidebarCollapsed: boolean;
}

interface DashboardStateContextType {
  state: DashboardState;
  updateResumesView: (updates: Partial<ResumesViewState>) => void;
  updateCreateNewView: (updates: Partial<CreateNewViewState>) => void;
  resetCreateNewView: () => void;
  setResumes: (resumesOrUpdater: ResumeListItem[] | ((prev: ResumeListItem[]) => ResumeListItem[])) => void;
  setLoading: (loading: boolean) => void;
  setHasExistingResumes: (hasExisting: boolean) => void;
  setCheckingResumes: (checking: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  setActiveTab: (tab: 'all' | 'archived') => void;
}

const DEFAULT_THEME: ResumeTheme = 'professional';
const defaultCreateNewState: CreateNewViewState = {
  title: '',
  theme: DEFAULT_THEME,
  colorScheme: TEMPLATE_COLOR_CONFIGS[DEFAULT_THEME].defaultScheme,
  animationEnabled: true,
  previewContent: null,
  importedContent: null,
  showImportNotice: false,
  activeTab: 'editor',
};

const defaultState: DashboardState = {
  resumesView: {
    includeArchived: false,
    activeTab: 'all',
    resumes: [],
    loading: false,
    hasExistingResumes: false,
    checkingResumes: true,
  },
  createNewView: defaultCreateNewState,
  sidebarCollapsed: true, // Default to collapsed for more working space
};

const DashboardStateContext = createContext<DashboardStateContextType | undefined>(undefined);

export function DashboardStateProvider({ children }: { children: ReactNode }) {
  // Always start with defaultState to prevent hydration mismatch
  // localStorage will be read after mount in useEffect
  const [state, setState] = useState<DashboardState>(defaultState);

  // Read localStorage after component mounts to avoid SSR hydration mismatch
  // Initialize from localStorage - only runs once on mount
  useEffect(() => {
    const saved = localStorage.getItem('dashboard-sidebar-collapsed');
    if (saved !== null) {
      setState(prev => ({
        ...prev,
        sidebarCollapsed: saved === 'true',
      }));
    }
  }, []);

  const updateResumesView = (updates: Partial<ResumesViewState>) => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        ...updates,
      },
    }));
  };

  // New: setActiveTab for dashboard tabs
  const setActiveTab = (tab: 'all' | 'archived') => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        activeTab: tab,
        includeArchived: tab === 'archived',
      },
    }));
  };

  const updateCreateNewView = (updates: Partial<CreateNewViewState>) => {
    setState(prev => ({
      ...prev,
      createNewView: {
        ...prev.createNewView,
        ...updates,
      },
    }));
  };

  const resetCreateNewView = () => {
    setState(prev => ({
      ...prev,
      createNewView: defaultCreateNewState,
    }));
  };

  const setResumes = (resumesOrUpdater: ResumeListItem[] | ((prev: ResumeListItem[]) => ResumeListItem[])) => {
    setState(prev => {
      const newResumes = typeof resumesOrUpdater === 'function'
        ? resumesOrUpdater(prev.resumesView.resumes)
        : resumesOrUpdater;

      return {
        ...prev,
        resumesView: {
          ...prev.resumesView,
          resumes: newResumes,
        },
      };
    });
  };

  const setLoading = (loading: boolean) => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        loading,
      },
    }));
  };

  const setHasExistingResumes = (hasExisting: boolean) => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        hasExistingResumes: hasExisting,
      },
    }));
  };

  const setCheckingResumes = (checking: boolean) => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        checkingResumes: checking,
      },
    }));
  };

  const setSidebarCollapsed = (collapsed: boolean) => {
    setState(prev => ({
      ...prev,
      sidebarCollapsed: collapsed,
    }));
    // Persist to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('dashboard-sidebar-collapsed', String(collapsed));
    }
  };

  const toggleSidebar = () => {
    setState(prev => {
      const newCollapsed = !prev.sidebarCollapsed;
      // Persist to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard-sidebar-collapsed', String(newCollapsed));
      }
      return {
        ...prev,
        sidebarCollapsed: newCollapsed,
      };
    });
  };

  return (
    <DashboardStateContext.Provider
      value={{
        state,
        updateResumesView,
        updateCreateNewView,
        resetCreateNewView,
        setResumes,
        setLoading,
        setHasExistingResumes,
        setCheckingResumes,
        setSidebarCollapsed,
        toggleSidebar,
        setActiveTab, // New method for tab switching
      }}
    >
      {children}
    </DashboardStateContext.Provider>
  );
}

export function useDashboardState() {
  const context = useContext(DashboardStateContext);
  if (context === undefined) {
    throw new Error('useDashboardState must be used within a DashboardStateProvider');
  }
  return context;
}

