'use client';

import React, { useState, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { ResumeTheme } from '@/lib/types';
import { TEMPLATE_METADATA, TemplateMetadata } from '@/lib/template-metadata';
import { getTemplateComponent } from '@/lib/template-registry';
import { getDemoContentForTemplate } from '@/lib/demo-personas';
import Loading from '@/components/common/Loading';

interface TemplateSelectorProps {
  selectedTheme: ResumeTheme;
  onThemeChange: (theme: ResumeTheme) => void;
}

export default function TemplateSelector({ selectedTheme, onThemeChange }: TemplateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedTemplate = TEMPLATE_METADATA.find(t => t.value === selectedTheme);

  const filteredTemplates = TEMPLATE_METADATA.filter(template => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      template.label.toLowerCase().includes(query) ||
      template.description.toLowerCase().includes(query) ||
      template.industries.some(ind => ind.toLowerCase().includes(query))
    );
  });

  const handleSelectTemplate = (theme: ResumeTheme) => {
    onThemeChange(theme);
    setIsOpen(false);
    setSearchQuery('');
  };

  const getTemplateIcon = (template: TemplateMetadata) => {
    // Return different icons based on template characteristics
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
    // Default icon
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  };

  return (
    <>
      {/* Premium Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full group relative flex items-center justify-between gap-3 px-4 py-2.5 bg-gradient-to-r from-purple-50/80 to-indigo-50/80 dark:from-purple-900/30 dark:to-indigo-900/30 backdrop-blur-sm border border-purple-200/60 dark:border-purple-700/60 rounded-2xl hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.01]"
      >
        <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
          {selectedTemplate && getTemplateIcon(selectedTemplate)}
          <span className="font-bold">{selectedTemplate?.label || 'Select Template'}</span>
        </div>
        <svg className="w-4 h-4 text-purple-500 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Premium Modal - Rendered via Portal */}
      {isOpen && typeof window !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content - Centered with Premium Shadows & Glow */}
          <div className="relative w-full max-w-7xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-3xl overflow-hidden animate-scale-in my-auto shadow-[0_0_60px_-15px_rgba(0,0,0,0.3),0_20px_50px_-20px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.05)] dark:shadow-[0_0_60px_-15px_rgba(0,0,0,0.8),0_20px_50px_-20px_rgba(0,0,0,0.9),0_0_100px_20px_rgba(139,92,246,0.15)] ring-1 ring-black/5 dark:ring-white/10">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-8 py-6 border-b border-purple-500/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Choose Your Template</h2>
                  <p className="text-purple-100">Select the perfect design for your resume</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:rotate-90"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Search Bar */}
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search templates by name, industry, or style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/30 transition-all duration-300"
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
                    const isSelected = template.value === selectedTheme;
                    return (
                      <button
                        key={template.value}
                        onClick={() => handleSelectTemplate(template.value)}
                        className={`group relative text-left rounded-2xl border-2 transition-all duration-300 hover:scale-[1.02] overflow-hidden ${
                          isSelected
                            ? 'bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-900/30 border-purple-500 shadow-xl ring-4 ring-purple-500/20'
                            : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500 hover:shadow-lg'
                        }`}
                      >
                        {/* Selected Badge */}
                        {isSelected && (
                          <div className="absolute top-2 right-2 z-10 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full p-2 shadow-lg ring-4 ring-white dark:ring-gray-800">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}

                        {/* Template Preview */}
                        <div className="relative bg-white overflow-hidden" style={{ width: '100%', paddingBottom: '70%' }}>
                          <div className="absolute inset-0 overflow-hidden">
                            {/* Zoom container - scales content to show preview */}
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
                                  animationEnabled: false  // Disable for static previews in selector
                                })}
                              </div>
                            </Suspense>
                          </div>
                          {/* Gradient overlay for depth */}
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
                          {/* Hover/Selected overlay */}
                          <div className={`absolute inset-0 bg-purple-600/5 transition-opacity duration-200 ${
                            isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                          }`} />
                        </div>

                        {/* Template Info */}
                        <div className="p-5">

                          {/* Content */}
                          <div className="flex items-start gap-3 mb-3">
                            {/* Icon */}
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isSelected
                                ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg'
                                : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-700 text-gray-600 dark:text-gray-300 group-hover:from-purple-100 group-hover:to-indigo-100 dark:group-hover:from-purple-900/50 dark:group-hover:to-indigo-900/50'
                            }`}>
                              {getTemplateIcon(template)}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className={`text-lg font-bold mb-1 ${
                                isSelected ? 'text-purple-900 dark:text-purple-100' : 'text-gray-900 dark:text-gray-100'
                              }`}>
                                {template.label}
                              </h3>
                              <p className={`text-xs ${
                                isSelected ? 'text-purple-700 dark:text-purple-300' : 'text-gray-600 dark:text-gray-400'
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
                                className={`text-xs px-2 py-0.5 rounded-lg font-normal ${
                                  isSelected
                                    ? 'bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200'
                                    : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                                }`}
                              >
                                {industry}
                              </span>
                            ))}
                            {template.industries.length > 2 && (
                              <span className={`text-xs px-2 py-0.5 rounded-lg font-normal ${
                                isSelected
                                  ? 'bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200'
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
                                className={`text-xs px-1.5 py-0.5 rounded ${
                                  isSelected
                                    ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
                                    : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                }`}
                              >
                                {char}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Hover Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-indigo-500/0 group-hover:from-purple-500/5 group-hover:to-indigo-500/5 transition-all duration-300 pointer-events-none" />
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
    </>
  );
}

