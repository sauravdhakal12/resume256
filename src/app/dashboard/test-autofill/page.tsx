'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ResumeWizard from '@/components/wizard/ResumeWizard';
import { ResumeContent, ResumeTheme } from '@/lib/types';
import { demoResumeContent } from '@/lib/demo-resumes';
import { Feature, isFeatureEnabled, getFeatureStatusMessage } from '@/lib/config/features';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle } from 'lucide-react';

export default function AutofillTestPage() {
  const router = useRouter();
  const [title, setTitle] = useState('Test Resume - Autofilled');
  const [theme, setTheme] = useState<ResumeTheme>('professional');
  const [colorScheme, setColorScheme] = useState<string>('blue');
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(null);
  const [isAutofilled, setIsAutofilled] = useState(false);

  // Feature gate
  useEffect(() => {
    if (!isFeatureEnabled(Feature.AUTO_FILL)) {
      router.push('/dashboard');
    }
  }, [router]);

  // Show disabled state if feature not enabled
  if (!isFeatureEnabled(Feature.AUTO_FILL)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-yellow-600 dark:text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Autofill Test Unavailable
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {getFeatureStatusMessage(Feature.AUTO_FILL)}
          </p>
        </div>
      </div>
    );
  }

  const handleAutofill = () => {
    setPreviewContent(demoResumeContent);
    setIsAutofilled(true);
  };

  const handleClear = () => {
    setPreviewContent(null);
    setIsAutofilled(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -mx-4 sm:-mx-6 lg:-mx-8 -my-10">
      {/* Header */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-2xl rounded-b-[2rem] px-4 md:px-6 py-5 sticky top-0 z-10 shadow-xl shadow-gray-200/20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <div className="relative flex-1 max-w-2xl">
              <Input
                type="text"
                placeholder="Test Resume Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
                icon={
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                }
                className="text-lg font-medium"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Autofill Button */}
            {!isAutofilled && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleAutofill}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
              >
                Autofill Demo Data
              </Button>
            )}
            
            {isAutofilled && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                }
              >
                Clear
              </Button>
            )}
            
            <Button
              variant="primary"
              size="sm"
              onClick={() => router.push('/dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Status Banner */}
      {isAutofilled && (
        <div className="mx-4 md:mx-6 mt-8 p-5 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-purple-900/30 dark:via-pink-900/30 dark:to-indigo-900/30 border-2 border-purple-200 dark:border-purple-800 rounded-2xl shadow-lg backdrop-blur-sm animate-slide-in">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-purple-900 dark:text-purple-300 text-lg">Demo data loaded!</h3>
              <p className="text-sm text-purple-700 dark:text-purple-400 mt-1 font-medium">
                Form populated with sample resume content. Edit any field to test functionality.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Wizard */}
      <div className="flex-1 overflow-hidden pt-6 pb-6">
        <div className="h-full px-4 sm:px-6 lg:px-8">
          <div className="h-full flex flex-col">
            <div className="flex-1 min-h-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
              <ResumeWizard
                initialContent={previewContent ?? undefined}
                initialTheme={theme}
                initialColorScheme={colorScheme}
                onChange={setPreviewContent}
                onThemeChange={setTheme}
                onColorSchemeChange={setColorScheme}
                onComplete={(content) => {
                  console.log('Wizard complete - form submitted:', content);
                  alert('Test complete! Check console for form data.');
                }}
                layout="vertical"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
