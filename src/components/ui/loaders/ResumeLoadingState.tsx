'use client';

import { useEffect, useState } from 'react';

interface ResumeLoadingStateProps {
  stage: 'auth' | 'encryption' | 'fetching' | 'decrypting';
  message?: string;
}

export function ResumeLoadingState({ stage, message }: ResumeLoadingStateProps) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const getStageInfo = () => {
    switch (stage) {
      case 'auth':
        return {
          title: 'Initializing',
          description: 'Verifying authentication',
          progress: 25,
        };
      case 'encryption':
        return {
          title: 'Unlocking',
          description: 'Loading encryption key',
          progress: 50,
        };
      case 'fetching':
        return {
          title: 'Loading',
          description: 'Fetching resume data',
          progress: 75,
        };
      case 'decrypting':
        return {
          title: 'Decrypting',
          description: 'Preparing your resume',
          progress: 90,
        };
    }
  };

  const stageInfo = getStageInfo();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center max-w-md px-4">
        {/* Animated spinner */}
        <div className="relative inline-block mb-6">
          <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 border-t-brand-primary-hover dark:border-t-brand-primary rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-xs font-bold text-brand-primary-hover dark:text-brand-primary">
              {stageInfo.progress}%
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {stageInfo.title}{dots}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {message || stageInfo.description}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-brand-primary-hover dark:bg-brand-primary h-full transition-all duration-500 ease-out"
            style={{ width: `${stageInfo.progress}%` }}
          />
        </div>

        {/* Skeleton preview - shown during later stages */}
        {(stage === 'fetching' || stage === 'decrypting') && (
          <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm space-y-3 text-left">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-5/6"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-2/3"></div>
          </div>
        )}
      </div>
    </div>
  );
}
