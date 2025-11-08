'use client';

import { ResumeTheme } from '@/lib/types';
import { getTemplateMetadata } from '@/lib/template-metadata';

interface TemplateInfoPanelProps {
  theme: ResumeTheme;
}

export default function TemplateInfoPanel({ theme }: TemplateInfoPanelProps) {
  const metadata = getTemplateMetadata(theme);

  if (!metadata) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{metadata.label}</h3>
          <p className="text-sm text-gray-600 mt-0.5">{metadata.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Industries */}
        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Industries
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {metadata.industries.map((industry, idx) => (
              <span
                key={idx}
                className="text-xs px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md border border-blue-100"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        {/* Best For */}
        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Best For
          </h4>
          <ul className="space-y-1">
            {metadata.bestFor.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex items-start gap-1.5">
                <span className="text-green-600 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Characteristics */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 flex items-center gap-1.5">
          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
          Design Characteristics
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {metadata.characteristics.map((char, idx) => (
            <span
              key={idx}
              className="text-xs px-2.5 py-1 bg-purple-50 text-purple-700 rounded-md border border-purple-100"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

