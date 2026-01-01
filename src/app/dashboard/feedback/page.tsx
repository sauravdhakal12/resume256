'use client';

import React, { useState, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui';
import { TEMPLATE_METADATA } from '@/features/resume/utils/template-metadata';
import { ResumeTheme } from '@/lib/types';
import TemplateSelector from '@/features/resume/components/templates/components/TemplateSelector';
import { getTemplateComponent } from '@/features/resume/utils/template-registry';
import { getDemoContentForTemplate } from '@/features/resume/data/demo-personas';
import Loading from '@/components/ui/loaders/Loading';

type FormState = 'idle' | 'submitting' | 'success' | 'error';
type Scope = 'template' | 'general';
type Category = 'UI' | 'UX' | 'Performance' | 'Security' | 'Other';

export default function FeedbackPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [scope, setScope] = useState<Scope>('general');
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTheme | ''>('');
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<Category | ''>('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');

    try {
      // Convert template value to label for the API
      const templateLabel = selectedTemplate
        ? TEMPLATE_METADATA.find(t => t.value === selectedTemplate)?.label
        : undefined;

      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope,
          templateName: scope === 'template' ? templateLabel : undefined,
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
    setSelectedTemplate('');
    setIsTemplateModalOpen(false);
    setSearchQuery('');
    setCategory('');
    setSubject('');
    setMessage('');
    setErrorMessage('');
  };

  const handleSelectTemplate = (theme: ResumeTheme) => {
    setSelectedTemplate(theme);
    setIsTemplateModalOpen(false);
    setSearchQuery('');
  };

  const filteredTemplates = TEMPLATE_METADATA.filter(template => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      template.label.toLowerCase().includes(query) ||
      template.description.toLowerCase().includes(query) ||
      template.industries.some(ind => ind.toLowerCase().includes(query))
    );
  });

  const getTemplateIcon = (template: typeof TEMPLATE_METADATA[0]) => {
    if (template.characteristics.includes('ATS-optimized')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    }
    if (template.characteristics.includes('Sidebar layout')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      );
    }
    if (template.characteristics.includes('Minimalist') || template.characteristics.includes('Clean')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      );
    }
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-hover via-brand-secondary to-brand-tertiary">
            Send
          </span>
          <span className="text-gray-800 dark:text-gray-100"> Feedback</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Help us improve Resume256 by sharing your thoughts, reporting issues, or suggesting features
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
        {formState === 'success' ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-success/10 dark:bg-success-hover/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-success-hover dark:text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Thank You!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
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
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                What is your feedback about?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setScope('general')}
                  className={`p-4 rounded-lg border-2 transition-all ${scope === 'general'
                      ? 'border-brand-primary bg-brand-primary/5 dark:bg-brand-primary-hover/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${scope === 'general' ? 'border-brand-primary' : 'border-gray-300 dark:border-gray-600'
                      }`}>
                      {scope === 'general' && (
                        <div className="w-3 h-3 rounded-full bg-brand-primary"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-gray-900 dark:text-gray-100">General</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Overall product feedback</div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScope('template')}
                  className={`p-4 rounded-lg border-2 transition-all ${scope === 'template'
                      ? 'border-brand-primary bg-brand-primary/5 dark:bg-brand-primary-hover/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${scope === 'template' ? 'border-brand-primary' : 'border-gray-300 dark:border-gray-600'
                      }`}>
                      {scope === 'template' && (
                        <div className="w-3 h-3 rounded-full bg-brand-primary"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-gray-900 dark:text-gray-100">Template-Specific</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Feedback about a template</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Template Selector (conditional) */}
            {scope === 'template' && (
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Which template? {!selectedTemplate && <span className="text-danger">*</span>}
                </label>
                {selectedTemplate ? (
                  <TemplateSelector
                    selectedTheme={selectedTemplate}
                    onThemeChange={(theme) => setSelectedTemplate(theme)}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsTemplateModalOpen(true)}
                    className="w-full group relative flex items-center justify-between gap-3 px-4 py-2.5 bg-gradient-to-r from-brand-primary/5 to-brand-primary/5 dark:from-brand-primary-hover/30 dark:to-brand-primary-hover/30 backdrop-blur-sm border border-brand-primary/20 dark:border-brand-primary-hover/60 rounded-2xl hover:border-brand-primary-light dark:hover:border-brand-primary transition-all duration-300 hover:shadow-xl hover:shadow-brand-primary/10 hover:scale-[1.01]"
                  >
                    <div className="flex items-center gap-2 text-brand-primary-hover dark:text-brand-primary/30">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="font-bold">Select a template</span>
                    </div>
                    <svg className="w-4 h-4 text-brand-primary group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {/* Step 2: Category Selection */}
            <div>
              <label htmlFor="category" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category | '')}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
              >
                <option value="">Select a category...</option>
                <option value="UI">UI - Visual design, layout, colors</option>
                <option value="UX">UX - User experience, workflows</option>
                <option value="Performance">Performance - Speed, loading times</option>
                <option value="Security">Security - Privacy, encryption concerns</option>
                <option value="Other">Other - Feature requests, general comments</option>
              </select>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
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
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                placeholder="Please provide detailed feedback..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all resize-y"
              />
            </div>

            {/* Error Message */}
            {formState === 'error' && (
              <div className="p-4 bg-danger/5 dark:bg-danger-hover/20 border border-danger/20 dark:border-danger-hover rounded-lg">
                <p className="text-sm text-danger-hover dark:text-danger">{errorMessage}</p>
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

      {/* Template Picker Modal */}
      {isTemplateModalOpen && typeof window !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsTemplateModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-7xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-3xl overflow-hidden animate-scale-in my-auto shadow-[0_0_60px_-15px_rgba(0,0,0,0.3),0_20px_50px_-20px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.05)] dark:shadow-[0_0_60px_-15px_rgba(0,0,0,0.8),0_20px_50px_-20px_rgba(0,0,0,0.9),0_0_100px_20px_rgba(139,92,246,0.15)] ring-1 ring-black/5 dark:ring-white/10">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-brand-accent-hover via-brand-primary-hover to-brand-primary-hover px-8 py-6 border-b border-brand-accent/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Choose Your Template</h2>
                  <p className="text-brand-accent/10">Select the template you want to give feedback about</p>
                </div>
                <button
                  onClick={() => setIsTemplateModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:rotate-90"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-accent-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search templates by name, industry, or style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl text-white placeholder-brand-accent/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/30 transition-all duration-300"
                />
              </div>
            </div>

            {/* Template Grid */}
            <div className="overflow-y-auto p-8" style={{ maxHeight: 'calc(90vh - 200px)' }}>
              {filteredTemplates.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-500 dark:text-gray-400 text-lg">No templates found matching {"\""}{searchQuery}{"\""}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTemplates.map((template) => {
                    const isSelected = template.value === selectedTemplate;
                    return (
                      <button
                        key={template.value}
                        onClick={() => handleSelectTemplate(template.value)}
                        className={`group relative text-left rounded-2xl border-2 transition-all duration-300 hover:scale-[1.02] overflow-hidden ${isSelected
                            ? 'bg-gradient-to-br from-brand-accent/5 to-brand-primary/5 dark:from-brand-accent-hover/30 dark:to-brand-primary-hover/30 border-brand-accent shadow-xl ring-4 ring-brand-accent/20'
                            : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-brand-accent-light dark:hover:border-brand-accent hover:shadow-lg'
                          }`}
                      >
                        {/* Selected Badge */}
                        {isSelected && (
                          <div className="absolute top-2 right-2 z-10 bg-gradient-to-r from-brand-accent-hover to-brand-primary-hover text-white rounded-full p-2 shadow-lg ring-4 ring-white dark:ring-gray-800">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}

                        {/* Template Preview */}
                        <div className="relative bg-white overflow-hidden" style={{ width: '100%', paddingBottom: '70%' }}>
                          <div className="absolute inset-0 overflow-hidden">
                            <Suspense fallback={
                              <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                                <Loading size="sm" />
                              </div>
                            }>
                              <div
                                className="absolute left-1/2 top-0"
                                style={{
                                  width: '800px',
                                  marginLeft: '-400px',
                                  transform: 'scale(0.28)',
                                  transformOrigin: 'top center'
                                }}
                              >
                                {React.createElement(getTemplateComponent(template.value), {
                                  content: getDemoContentForTemplate(template.value),
                                  animationEnabled: false  // Disable for static previews
                                })}
                              </div>
                            </Suspense>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
                          <div className={`absolute inset-0 bg-brand-accent-hover/5 transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`} />
                        </div>

                        {/* Template Info */}
                        <div className="p-5">
                          <div className="flex items-start gap-3 mb-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${isSelected
                                ? 'bg-gradient-to-br from-brand-accent-hover to-brand-primary-hover text-white shadow-lg'
                                : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-700 text-gray-600 dark:text-gray-300 group-hover:from-brand-accent/10 group-hover:to-brand-primary/10 dark:group-hover:from-brand-accent-hover/50 dark:group-hover:to-brand-primary-hover/50'
                              }`}>
                              {getTemplateIcon(template)}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className={`text-lg font-bold mb-1 ${isSelected ? 'text-brand-accent-hover dark:text-brand-accent/10' : 'text-gray-900 dark:text-gray-100'
                                }`}>
                                {template.label}
                              </h3>
                              <p className={`text-xs ${isSelected ? 'text-brand-accent-hover dark:text-brand-accent-light' : 'text-gray-600 dark:text-gray-400'
                                }`}>
                                {template.description}
                              </p>
                            </div>
                          </div>

                          {/* Industries Tags */}
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {template.industries.slice(0, 2).map((industry, idx) => (
                              <span
                                key={idx}
                                className={`text-xs px-2 py-0.5 rounded-lg font-normal ${isSelected
                                    ? 'bg-brand-accent/20 dark:bg-brand-accent-hover text-brand-accent-hover dark:text-brand-accent/20'
                                    : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                                  }`}
                              >
                                {industry}
                              </span>
                            ))}
                            {template.industries.length > 2 && (
                              <span className={`text-xs px-2 py-0.5 rounded-lg font-normal ${isSelected
                                  ? 'bg-brand-accent/20 dark:bg-brand-accent-hover text-brand-accent-hover dark:text-brand-accent/20'
                                  : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                                }`}>
                                +{template.industries.length - 2}
                              </span>
                            )}
                          </div>

                          {/* Characteristics */}
                          <div className="flex flex-wrap gap-1">
                            {template.characteristics.slice(0, 2).map((char, idx) => (
                              <span
                                key={idx}
                                className={`text-xs px-1.5 py-0.5 rounded ${isSelected
                                    ? 'bg-brand-primary/10 dark:bg-brand-primary-hover/50 text-brand-primary-hover dark:text-brand-primary-light'
                                    : 'bg-brand-primary/5 dark:bg-brand-primary-hover/30 text-brand-primary-hover dark:text-brand-primary-light'
                                  }`}
                              >
                                {char}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Hover Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-accent/0 to-brand-primary/0 group-hover:from-brand-accent/5 group-hover:to-brand-primary/5 transition-all duration-300 pointer-events-none" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

