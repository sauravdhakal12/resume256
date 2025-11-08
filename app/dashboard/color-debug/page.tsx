'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { validateAllColorSchemes, type ContrastCheck } from '@/lib/resume-colors';

const SUPPORTED_TEMPLATES = ['executive', 'professional', 'modern', 'consulting', 'sidebarpro', 'creative', 'metrics', 'hybridats'] as const;
type SupportedTemplate = typeof SUPPORTED_TEMPLATES[number];

export default function ColorDebugPage() {
  const [copySuccess, setCopySuccess] = useState(false);
  const [copiedScheme, setCopiedScheme] = useState<string | null>(null);
  const [copiedTemplate, setCopiedTemplate] = useState<string | null>(null);
  const [expandedTemplates, setExpandedTemplates] = useState<Set<string>>(new Set());
  const [expandedSchemes, setExpandedSchemes] = useState<Set<string>>(new Set());

  // Validate all templates
  const allValidations = useMemo(() => {
    return SUPPORTED_TEMPLATES.map(template => ({
      template,
      validations: validateAllColorSchemes(template)
    }));
  }, []);

  // Generate AI-friendly debug text for all templates
  const generateDebugText = () => {
    let debugText = `# Color Contrast Report - All Templates\n\n`;

    allValidations.forEach(({ template, validations }) => {
      const failedValidations = validations.filter(v => !v.isValid);

      debugText += `## ${template.toUpperCase()} Template\n\n`;

      if (failedValidations.length === 0) {
        debugText += `✅ All ${validations.length} color schemes pass WCAG AA standards!\n\n`;
      } else {
        debugText += `Found ${failedValidations.length} color scheme(s) with contrast issues:\n\n`;

        failedValidations.forEach((validation) => {
          debugText += `### ${validation.schemeName} (ID: ${validation.schemeId})\n\n`;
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
      }

      debugText += `\n`;
    });

    debugText += `---\n`;
    debugText += `**WCAG Standards:**\n`;
    debugText += `- AA (Minimum): 4.5:1 for normal text, 3:1 for large text\n`;
    debugText += `- AAA (Enhanced): 7:1 for normal text, 4.5:1 for large text\n`;

    return debugText;
  };

  // Generate debug text for a single scheme
  const generateSchemeDebugText = (template: string, validation: typeof allValidations[0]['validations'][0]) => {
    let debugText = `# ${validation.schemeName} (${template} template)\n\n`;
    debugText += `**Scheme ID:** ${validation.schemeId}\n\n`;

    if (validation.isValid) {
      debugText += `✅ All contrast checks pass WCAG AA standards!\n\n`;
    } else {
      debugText += `**Issues:**\n`;
      validation.warnings.forEach((warning) => {
        debugText += `- ${warning}\n`;
      });
      debugText += `\n`;
    }

    debugText += `**Detailed Checks:**\n`;
    validation.checks.forEach((check) => {
      const status = check.meetsAA ? '✓' : '✗';
      debugText += `- ${status} ${check.label}: ${check.ratio.toFixed(2)}:1 (${check.foreground} on ${check.background})\n`;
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

  const handleCopyScheme = async (schemeKey: string, template: string, validation: typeof allValidations[0]['validations'][0]) => {
    const debugText = generateSchemeDebugText(template, validation);
    try {
      await navigator.clipboard.writeText(debugText);
      setCopiedScheme(schemeKey);
      setTimeout(() => setCopiedScheme(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Generate debug text for all schemes in a template
  const generateTemplateDebugText = (template: string, validations: typeof allValidations[0]['validations']) => {
    const failedValidations = validations.filter(v => !v.isValid);

    let debugText = `# ${template.toUpperCase()} Template - Color Contrast Report\n\n`;

    if (failedValidations.length === 0) {
      debugText += `✅ All ${validations.length} color schemes pass WCAG AA standards!\n\n`;
    } else {
      debugText += `Found ${failedValidations.length} color scheme(s) with contrast issues:\n\n`;
    }

    validations.forEach((validation) => {
      debugText += `## ${validation.schemeName}\n\n`;
      debugText += `**Scheme ID:** ${validation.schemeId}\n`;
      debugText += `**Status:** ${validation.isValid ? '✅ Pass' : '⚠️ Has Issues'}\n\n`;

      if (!validation.isValid) {
        debugText += `**Issues:**\n`;
        validation.warnings.forEach((warning) => {
          debugText += `- ${warning}\n`;
        });
        debugText += `\n`;
      }

      debugText += `**Detailed Checks:**\n`;
      validation.checks.forEach((check) => {
        const status = check.meetsAA ? '✓' : '✗';
        debugText += `- ${status} ${check.label}: ${check.ratio.toFixed(2)}:1 (${check.foreground} on ${check.background})\n`;
      });
      debugText += `\n`;
    });

    debugText += `---\n`;
    debugText += `**WCAG Standards:**\n`;
    debugText += `- AA (Minimum): 4.5:1 for normal text, 3:1 for large text\n`;
    debugText += `- AAA (Enhanced): 7:1 for normal text, 4.5:1 for large text\n`;

    return debugText;
  };

  const handleCopyTemplate = async (template: string, validations: typeof allValidations[0]['validations']) => {
    const debugText = generateTemplateDebugText(template, validations);
    try {
      await navigator.clipboard.writeText(debugText);
      setCopiedTemplate(template);
      setTimeout(() => setCopiedTemplate(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const toggleTemplate = (template: string) => {
    setExpandedTemplates(prev => {
      const next = new Set(prev);
      if (next.has(template)) {
        next.delete(template);
      } else {
        next.add(template);
      }
      return next;
    });
  };

  const toggleScheme = (key: string) => {
    setExpandedSchemes(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const totalSchemes = allValidations.reduce((sum, { validations }) => sum + validations.length, 0);
  const totalFailed = allValidations.reduce((sum, { validations }) =>
    sum + validations.filter(v => !v.isValid).length, 0
  );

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
              {totalSchemes} color scheme{totalSchemes !== 1 ? 's' : ''} across {SUPPORTED_TEMPLATES.length} templates •
              {' '}{totalFailed > 0 ? (
                <span className="text-yellow-600 dark:text-yellow-400">{totalFailed} with issues</span>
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

      {/* Supported Templates Info */}
      <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
          Supported Templates
        </h3>
        <p className="text-sm text-blue-800 dark:text-blue-400">
          This tool validates color contrast for templates that support color customization: <strong>Executive</strong> and <strong>Professional</strong>.
          Each template has different UI elements, so validation checks are template-specific.
        </p>
      </div>

      {/* WCAG Standards Info */}
      <div className="bg-gray-50 dark:bg-gray-900/20 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-300 mb-2">
          WCAG Contrast Standards
        </h3>
        <div className="text-sm text-gray-700 dark:text-gray-400 space-y-1">
          <div><strong>AA (Minimum):</strong> 4.5:1 for normal text, 3:1 for large text (18pt+)</div>
          <div><strong>AAA (Enhanced):</strong> 7:1 for normal text, 4.5:1 for large text</div>
        </div>
      </div>

      {/* Template Sections */}
      {allValidations.map(({ template, validations }) => {
        const isTemplateExpanded = expandedTemplates.has(template);
        const templateFailedCount = validations.filter(v => !v.isValid).length;

        return (
          <div
            key={template}
            className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Template Header */}
            <div className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <button
                onClick={() => toggleTemplate(template)}
                className="flex items-center gap-3 flex-1"
              >
                <svg
                  className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform ${
                    isTemplateExpanded ? 'rotate-90' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <div className="text-left">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 capitalize">
                    {template} Template
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    {validations.length} color scheme{validations.length !== 1 ? 's' : ''} •
                    {' '}{templateFailedCount > 0 ? (
                      <span className="text-yellow-600 dark:text-yellow-400">{templateFailedCount} with issues</span>
                    ) : (
                      <span className="text-green-600 dark:text-green-400">All passing</span>
                    )}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2">
                {/* Copy Template Debug Info Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyTemplate(template, validations);
                  }}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                  title="Copy debug info for all schemes in this template"
                >
                  {copiedTemplate === template ? (
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>

                {/* Template Status Badge */}
                {templateFailedCount === 0 ? (
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-sm font-semibold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    All Pass
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded-full text-sm font-semibold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    {templateFailedCount} Issue{templateFailedCount !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>

            {/* Template Content (Collapsible) */}
            {isTemplateExpanded && (
              <div className="border-t border-gray-200 dark:border-gray-700">
                {validations.map((validation) => {
                  const schemeKey = `${template}-${validation.schemeId}`;
                  const isSchemeExpanded = expandedSchemes.has(schemeKey);

                  return (
                    <div
                      key={validation.schemeId}
                      className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      {/* Scheme Header */}
                      <div className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                        <button
                          onClick={() => toggleScheme(schemeKey)}
                          className="flex items-center gap-3 flex-1"
                        >
                          <svg
                            className={`w-4 h-4 text-gray-400 dark:text-gray-500 transition-transform ${
                              isSchemeExpanded ? 'rotate-90' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <div className="text-left">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                              {validation.schemeName}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                              ID: <code className="font-mono bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">{validation.schemeId}</code>
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center gap-2">
                          {/* Copy Debug Info Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyScheme(schemeKey, template, validation);
                            }}
                            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                            title="Copy debug info for this scheme"
                          >
                            {copiedScheme === schemeKey ? (
                              <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            )}
                          </button>

                          {/* Scheme Status Badge */}
                          {validation.isValid ? (
                            <span className="px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-xs font-semibold flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Pass
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded-full text-xs font-semibold flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                              </svg>
                              {validation.warnings.length} Warning{validation.warnings.length !== 1 ? 's' : ''}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Scheme Content (Collapsible) */}
                      {isSchemeExpanded && (
                        <div className="px-6 pb-6 bg-gray-50 dark:bg-gray-900/30">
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
                          <div className="space-y-3">
                            {validation.checks.map((check, idx) => (
                              <ContrastRow key={idx} check={check} />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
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

