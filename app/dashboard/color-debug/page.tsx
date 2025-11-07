'use client';

import Link from 'next/link';
import { useState } from 'react';
import { validateAllColorSchemes, type ContrastCheck } from '@/lib/resume-colors';

export default function ColorDebugPage() {
  const [templateTheme, setTemplateTheme] = useState<'executive' | 'professional'>('executive');
  const validations = validateAllColorSchemes(templateTheme);
  const [copySuccess, setCopySuccess] = useState(false);

  // Generate AI-friendly debug text
  const generateDebugText = () => {
    const failedValidations = validations.filter(v => !v.isValid);

    if (failedValidations.length === 0) {
      return `# Color Contrast Report for ${templateTheme.toUpperCase()} Template

✅ All color schemes pass WCAG AA standards!

Total schemes checked: ${validations.length}
All schemes meet minimum accessibility requirements.`;
    }

    let debugText = `# Color Contrast Issues for ${templateTheme.toUpperCase()} Template\n\n`;
    debugText += `Found ${failedValidations.length} color scheme(s) with contrast issues:\n\n`;

    failedValidations.forEach((validation) => {
      debugText += `## ${validation.schemeName} (ID: ${validation.schemeId})\n\n`;
      debugText += `**Issues:**\n`;
      validation.warnings.forEach((warning) => {
        debugText += `- ${warning}\n`;
      });
      debugText += `\n**Detailed Checks:**\n`;
      validation.checks.forEach((check) => {
        const status = check.meetsAA ? '✓' : '✗';
        debugText += `- ${status} ${check.label}: ${check.ratio.toFixed(2)}:1 (${check.foreground} on ${check.background})\n`;
      });
      debugText += `\n`;
    });

    debugText += `\n---\n`;
    debugText += `**WCAG Standards:**\n`;
    debugText += `- AA (Minimum): 4.5:1 for normal text, 3:1 for large text\n`;
    debugText += `- AAA (Enhanced): 7:1 for normal text, 4.5:1 for large text\n`;

    return debugText;
  };

  const handleCopyDebug = async () => {
    const debugText = generateDebugText();
    try {
      await navigator.clipboard.writeText(debugText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const failedCount = validations.filter(v => !v.isValid).length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center mb-4"
        >
          <svg
            className="w-5 h-5 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Dashboard
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Color Contrast Debug Tool
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {validations.length} color scheme{validations.length !== 1 ? 's' : ''} •
              {' '}{failedCount > 0 ? (
                <span className="text-yellow-600 dark:text-yellow-400">{failedCount} with issues</span>
              ) : (
                <span className="text-green-600 dark:text-green-400">All passing</span>
              )}
            </p>
          </div>

          {/* Copy Debug Button */}
          <button
            onClick={handleCopyDebug}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
          >
            {copySuccess ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Debug Info
              </>
            )}
          </button>
        </div>
      </div>

      {/* Template Selector */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Select Template to Test
        </label>
        <div className="flex gap-3">
          <button
            onClick={() => setTemplateTheme('executive')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              templateTheme === 'executive'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Executive Template
          </button>
          <button
            onClick={() => setTemplateTheme('professional')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              templateTheme === 'professional'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Professional Template
          </button>
        </div>
      </div>

      {/* WCAG Standards Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
          WCAG Contrast Standards
        </h3>
        <div className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
          <div><strong>AA (Minimum):</strong> 4.5:1 for normal text, 3:1 for large text (18pt+)</div>
          <div><strong>AAA (Enhanced):</strong> 7:1 for normal text, 4.5:1 for large text</div>
        </div>
      </div>

      {/* Color Schemes */}
      {validations.map((validation) => (
        <div
          key={validation.schemeId}
          className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          {/* Scheme Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {validation.schemeName}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                ID: <code className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{validation.schemeId}</code>
                {' '}• Template: <span className="uppercase font-medium">{templateTheme}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              {validation.isValid ? (
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-sm font-semibold flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  All Checks Pass
                </span>
              ) : (
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded-full text-sm font-semibold flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  {validation.warnings.length} Warning{validation.warnings.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          </div>

          {/* Warnings */}
          {validation.warnings.length > 0 && (
            <div className="mb-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                Accessibility Warnings:
              </h4>
              <ul className="text-sm text-yellow-800 dark:text-yellow-400 space-y-1">
                {validation.warnings.map((warning, idx) => (
                  <li key={idx}>• {warning}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Contrast Checks */}
          <div className="space-y-4">
            {validation.checks.map((check, idx) => (
              <ContrastRow key={idx} check={check} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ContrastRow({ check }: { check: ContrastCheck }) {
  const passesAA = check.meetsAA;
  const ratioColor = passesAA ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-sm text-gray-900 dark:text-gray-100">
          {check.label}
        </span>
        <span className={`text-lg font-bold ${ratioColor}`}>
          {check.ratio.toFixed(2)}:1
        </span>
      </div>

      {/* Visual Preview */}
      <div className="flex gap-4 mb-3">
        {/* Sample text preview */}
        <div
          className="flex-1 p-4 rounded-lg text-center font-medium border border-gray-300 dark:border-gray-600"
          style={{ backgroundColor: check.background, color: check.foreground }}
        >
          Sample Text Preview
        </div>
        
        {/* Color swatches */}
        <div className="flex gap-2 items-center">
          <div
            className="w-12 h-12 rounded border-2 border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: check.foreground }}
            title={check.foreground}
          />
          <span className="text-xs text-gray-500 dark:text-gray-400">on</span>
          <div
            className="w-12 h-12 rounded border-2 border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: check.background }}
            title={check.background}
          />
        </div>
      </div>

      {/* WCAG Compliance Badges */}
      <div className="flex gap-2 flex-wrap mb-3">
        <Badge label="AA" passed={check.meetsAA} tooltip="4.5:1 for normal text" />
        <Badge label="AA Large" passed={check.meetsAALarge} tooltip="3:1 for large text (18pt+)" />
        <Badge label="AAA" passed={check.meetsAAA} tooltip="7:1 for normal text" />
        <Badge label="AAA Large" passed={check.meetsAAALarge} tooltip="4.5:1 for large text" />
      </div>

      {/* Color Codes */}
      <div className="text-xs text-gray-600 dark:text-gray-400 font-mono flex gap-4">
        <span>Foreground: {check.foreground}</span>
        <span>Background: {check.background}</span>
      </div>
    </div>
  );
}

function Badge({ label, passed, tooltip }: { label: string; passed: boolean; tooltip: string }) {
  return (
    <span
      className={`
        px-2 py-1 rounded text-xs font-semibold inline-flex items-center gap-1
        ${
          passed
            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }
      `}
      title={tooltip}
    >
      {label} {passed ? '✓' : '✗'}
    </span>
  );
}

