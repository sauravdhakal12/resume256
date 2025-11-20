'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { TEMPLATE_METADATA } from '@/lib/template-metadata';
import { useEncryption } from '@/lib/crypto/encryption-context';

type FormState = 'idle' | 'submitting' | 'success' | 'error';
type Scope = 'template' | 'general';
type Category = 'UI' | 'UX' | 'Performance' | 'Security' | 'Other';

export default function FeedbackPage() {
  const { userId } = useEncryption();
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const [scope, setScope] = useState<Scope>('general');
  const [templateName, setTemplateName] = useState('');
  const [category, setCategory] = useState<Category>('UI');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope,
          templateName: scope === 'template' ? templateName : undefined,
          category,
          subject,
          message,
          url: window.location.href,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle rate limit error with more details
        if (response.status === 429) {
          const details = data.details || 'Too many feedback submissions. Please try again later.';
          throw new Error(details);
        }
        throw new Error(data.error || 'Failed to submit feedback');
      }

      setFormState('success');
    } catch (error) {
      setFormState('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  };

  const handleReset = () => {
    setFormState('idle');
    setScope('general');
    setTemplateName('');
    setCategory('UI');
    setSubject('');
    setMessage('');
    setErrorMessage('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500">
            Send
          </span>
          <span className="text-slate-800 dark:text-slate-100"> Feedback</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          Help us improve Resume256 by sharing your thoughts, reporting issues, or suggesting features
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
        {formState === 'success' ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Thank You!
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Your feedback has been submitted successfully. We appreciate you taking the time to help us improve.
            </p>
            <Button
              variant="primary"
              onClick={handleReset}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              }
            >
              Submit Another
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Scope Selection */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                What is your feedback about?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setScope('general')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    scope === 'general'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      scope === 'general' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {scope === 'general' && (
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">General</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Overall product feedback</div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScope('template')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    scope === 'template'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      scope === 'template' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {scope === 'template' && (
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Template-Specific</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Feedback about a template</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Template Selector (conditional) */}
            {scope === 'template' && (
              <div>
                <label htmlFor="template" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Which template?
                </label>
                <select
                  id="template"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  required={scope === 'template'}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="">Select a template...</option>
                  {TEMPLATE_METADATA.map((template) => (
                    <option key={template.value} value={template.label}>
                      {template.label} - {template.description}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Step 2: Category Selection */}
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="UI">UI - Visual design, layout, colors</option>
                <option value="UX">UX - User experience, workflows</option>
                <option value="Performance">Performance - Speed, loading times</option>
                <option value="Security">Security - Privacy, encryption concerns</option>
                <option value="Other">Other - Feature requests, general comments</option>
              </select>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                maxLength={100}
                placeholder="Brief summary of your feedback"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                placeholder="Please provide detailed feedback..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-y"
              />
            </div>

            {/* Error Message */}
            {formState === 'error' && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="primary"
                disabled={formState === 'submitting'}
                loading={formState === 'submitting'}
                fullWidth
                icon={
                  !formState && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  )
                }
              >
                {formState === 'submitting' ? 'Sending...' : 'Send Feedback'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

