'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ResumeContent, ResumeTheme, ResumeListItem } from '@/lib/types';

interface ResumesViewState {
  includeArchived: boolean;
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
  previewContent: ResumeContent | null;
  importedContent: ResumeContent | null;
  showImportNotice: boolean;
  activeTab: 'editor' | 'preview';
}

interface DashboardState {
  resumesView: ResumesViewState;
  createNewView: CreateNewViewState;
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
}

const defaultCreateNewState: CreateNewViewState = {
  title: '',
  theme: 'professional',
  colorScheme: 'amber',
  previewContent: null,
  importedContent: null,
  showImportNotice: false,
  activeTab: 'editor',
};

const defaultState: DashboardState = {
  resumesView: {
    includeArchived: false,
    resumes: [],
    loading: false,
    hasExistingResumes: false,
    checkingResumes: true,
  },
  createNewView: defaultCreateNewState,
};

const DashboardStateContext = createContext<DashboardStateContextType | undefined>(undefined);

export function DashboardStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DashboardState>(defaultState);

  const updateResumesView = (updates: Partial<ResumesViewState>) => {
    setState(prev => ({
      ...prev,
      resumesView: {
        ...prev.resumesView,
        ...updates,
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

