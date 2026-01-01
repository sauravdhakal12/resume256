'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { validateAllColorSchemes, type ContrastCheck } from '@/features/resume/schemes/resume-colors';
import { copyToClipboard } from '@/lib/utils/clipboard';
import { ALL_TEMPLATES } from '@/features/resume/utils/template-registry';
import { Feature, isFeatureEnabled, getFeatureStatusMessage } from '@/lib/config/features';
import { AlertCircle } from 'lucide-react';

export default function ColorDebugPage() {
  const router = useRouter();
  const [copySuccess, setCopySuccess] = useState(false);
  const [copiedScheme, setCopiedScheme] = useState<string | null>(null);
  const [copiedTemplate, setCopiedTemplate] = useState<string | null>(null);
  const [expandedTemplates, setExpandedTemplates] = useState<Set<string>>(new Set());
  const [expandedSchemes, setExpandedSchemes] = useState<Set<string>>(new Set());

  // Check if COLOR_DEBUG feature is enabled
  useEffect(() => {
    if (!isFeatureEnabled(Feature.COLOR_DEBUG)) {
      router.push('/dashboard');
    }
  }, [router]);

  // Validate all templates
  const allValidations = useMemo(() => {
    return ALL_TEMPLATES.map(template => ({
      template,
      validations: validateAllColorSchemes(template)
    }));
  }, []);

  // Show disabled state if feature is not enabled
  if (!isFeatureEnabled(Feature.COLOR_DEBUG)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-warning/5 dark:bg-warning-hover/20 border border-warning/20 dark:border-warning-hover rounded-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-warning-hover dark:text-warning mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Color Debug Unavailable
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {getFeatureStatusMessage(Feature.COLOR_DEBUG)}
          </p>
        </div>
      </div>
    );
  }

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

  const handleCopyDebug = () => {
    const debugText = generateDebugText();
    const success = copyToClipboard(debugText);
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleCopyScheme = (schemeKey: string, template: string, validation: typeof allValidations[0]['validations'][0]) => {
    const debugText = generateSchemeDebugText(template, validation);
    const success = copyToClipboard(debugText);
    if (success) {
      setCopiedScheme(schemeKey);
      setTimeout(() => setCopiedScheme(null), 2000);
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

  const handleCopyTemplate = (template: string, validations: typeof allValidations[0]['validations']) => {
    const debugText = generateTemplateDebugText(template, validations);
    const success = copyToClipboard(debugText);
    if (success) {
      setCopiedTemplate(template);
      setTimeout(() => setCopiedTemplate(null), 2000);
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
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-hover via-brand-accent to-brand-quaternary">
                Color Contrast
              </span>
              <span className="text-gray-800 dark:text-gray-100"> Debug</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {totalSchemes} color scheme{totalSchemes !== 1 ? 's' : ''} across {ALL_TEMPLATES.length} templates •
              {' '}{totalFailed > 0 ? (
                <span className="font-bold text-warning-hover dark:text-warning">{totalFailed} with issues</span>
              ) : (
                <span className="font-bold text-success-hover dark:text-success">All passing ✓</span>
              )}
            </p>

            {/* Quick Links */}
            <div className="flex gap-2 mt-4">
              <a
                href="/dashboard/ui-library"
                className="text-sm px-3 py-1.5 bg-brand-primary/10 hover:bg-brand-primary/20 dark:bg-brand-primary-hover/30 dark:hover:bg-brand-primary-hover/50 text-brand-primary-hover dark:text-brand-primary/30 font-normal rounded-lg transition-colors"
              >
                UI Library
              </a>
            </div>
          </div>

          {/* Copy Debug Button */}
          <button
            onClick={handleCopyDebug}
            className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800 rounded-xl hover:from-gray-800 hover:to-black dark:hover:from-gray-700 dark:hover:to-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {copySuccess ? (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Debug Info
              </>
            )}
          </button>
        </div>
      </div>

      {/* WCAG Standards Info */}
      <div className="relative bg-gradient-to-r from-brand-primary/5 to-brand-primary/5 dark:from-brand-primary-hover/20 dark:to-brand-primary-hover/20 border-2 border-brand-primary/20 dark:border-brand-primary-hover rounded-2xl p-6 backdrop-blur-sm shadow-lg mb-8 overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-brand-primary/10 to-brand-primary/10 rounded-tl-full"></div>

        <div className="relative flex items-center mb-3">
          <svg className="w-6 h-6 text-brand-primary-hover dark:text-brand-primary-light mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-bold text-brand-primary-hover dark:text-brand-primary/30">
            WCAG Contrast Standards
          </h3>
        </div>
        <div className="text-sm text-brand-primary-hover dark:text-brand-primary-light space-y-2 ml-9">
          <div className="flex items-start">
            <span className="text-brand-primary-hover dark:text-brand-primary-light mr-2">•</span>
            <span><strong>AA (Minimum):</strong> 4.5:1 for normal text, 3:1 for large text (18pt+)</span>
          </div>
          <div className="flex items-start">
            <span className="text-brand-primary-hover dark:text-brand-primary-light mr-2">•</span>
            <span><strong>AAA (Enhanced):</strong> 7:1 for normal text, 4.5:1 for large text</span>
          </div>
        </div>
      </div>

      {/* Template Sections */}
      {allValidations.map(({ template, validations }) => {
        const isTemplateExpanded = expandedTemplates.has(template);
        const templateFailedCount = validations.filter(v => !v.isValid).length;

        return (
          <div
            key={template}
            className="relative mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brand-accent/10 to-brand-quaternary/10 rounded-bl-full"></div>

            {/* Template Header */}
            <div className="relative w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors cursor-pointer">
              <button
                onClick={() => toggleTemplate(template)}
                className="flex items-center gap-4 flex-1"
              >
                <svg
                  className={`w-6 h-6 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isTemplateExpanded ? 'rotate-90' : ''
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <div className="text-left">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 capitalize">
                    {template} Template
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {validations.length} color scheme{validations.length !== 1 ? 's' : ''} •
                    {' '}{templateFailedCount > 0 ? (
                      <span className="font-bold text-warning-hover dark:text-warning">{templateFailedCount} with issues</span>
                    ) : (
                      <span className="font-bold text-success-hover dark:text-success">All passing</span>
                    )}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-3">
                {/* Copy Template Debug Info Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyTemplate(template, validations);
                  }}
                  className="p-2.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                  title="Copy debug info for all schemes in this template"
                >
                  {copiedTemplate === template ? (
                    <svg className="w-5 h-5 text-success-hover dark:text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <span className="px-4 py-2 bg-gradient-to-r from-success/10 to-success/10 dark:from-success-hover/30 dark:to-success-hover/30 text-success-hover dark:text-success rounded-xl text-sm font-bold flex items-center gap-2 shadow-md border border-success/20 dark:border-success-hover">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    All Pass
                  </span>
                ) : (
                  <span className="px-4 py-2 bg-gradient-to-r from-warning/10 to-warning/10 dark:from-warning-hover/30 dark:to-warning-hover/30 text-warning-hover dark:text-warning rounded-xl text-sm font-bold flex items-center gap-2 shadow-md border border-warning/20 dark:border-warning-hover">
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
              <div className="border-t-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/20">
                {validations.map((validation) => {
                  const schemeKey = `${template}-${validation.schemeId}`;
                  const isSchemeExpanded = expandedSchemes.has(schemeKey);

                  return (
                    <div
                      key={validation.schemeId}
                      className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      {/* Scheme Header */}
                      <div className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/50 dark:hover:bg-gray-800/30 transition-colors cursor-pointer">
                        <button
                          onClick={() => toggleScheme(schemeKey)}
                          className="flex items-center gap-3 flex-1"
                        >
                          <svg
                            className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${isSchemeExpanded ? 'rotate-90' : ''
                              }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <div className="text-left">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                              {validation.schemeName}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              ID: <code className="font-mono bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-lg font-bold">{validation.schemeId}</code>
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
                            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                            title="Copy debug info for this scheme"
                          >
                            {copiedScheme === schemeKey ? (
                              <svg className="w-4 h-4 text-success-hover dark:text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                            <span className="px-3 py-1.5 bg-gradient-to-r from-success/10 to-success/10 dark:from-success-hover/30 dark:to-success-hover/30 text-success-hover dark:text-success rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm border border-success/20 dark:border-success-hover">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Pass
                            </span>
                          ) : (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-warning/10 to-warning/10 dark:from-warning-hover/30 dark:to-warning-hover/30 text-warning-hover dark:text-warning rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm border border-warning/20 dark:border-warning-hover">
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
                        <div className="px-6 pb-6 bg-white/50 dark:bg-gray-800/30">
                          {/* Warnings */}
                          {validation.warnings.length > 0 && (
                            <div className="mb-5 bg-gradient-to-r from-warning/5 to-warning/5 dark:from-warning-hover/20 dark:to-warning-hover/20 border-2 border-warning/30 dark:border-warning-hover rounded-xl p-5 backdrop-blur-sm shadow-lg">
                              <div className="flex items-center mb-3">
                                <svg className="w-5 h-5 text-warning-hover dark:text-warning mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <h4 className="text-sm font-bold text-warning-hover dark:text-warning/30">
                                  Accessibility Warnings:
                                </h4>
                              </div>
                              <ul className="text-sm text-warning-hover dark:text-warning space-y-2 ml-7">
                                {validation.warnings.map((warning, idx) => (
                                  <li key={idx} className="flex items-start">
                                    <span className="text-warning-hover dark:text-warning mr-2">•</span>
                                    <span>{warning}</span>
                                  </li>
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
  const ratioColor = passesAA ? 'text-success-hover dark:text-success' : 'text-danger-hover dark:text-danger';

  return (
    <div className="relative border-2 border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-bold text-base text-gray-800 dark:text-gray-100">
          {check.label}
        </span>
        <span className={`text-xl font-bold ${ratioColor}`}>
          {check.ratio.toFixed(2)}:1
        </span>
      </div>

      {/* Visual Preview */}
      <div className="flex gap-4 mb-4">
        {/* Sample text preview */}
        <div
          className="flex-1 p-4 rounded-xl text-center font-bold border-2 border-gray-300 dark:border-gray-600 shadow-inner"
          style={{ backgroundColor: check.background, color: check.foreground }}
        >
          Sample Text Preview
        </div>

        {/* Color swatches */}
        <div className="flex gap-3 items-center">
          <div
            className="w-14 h-14 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-md"
            style={{ backgroundColor: check.foreground }}
            title={check.foreground}
          />
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400">on</span>
          <div
            className="w-14 h-14 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-md"
            style={{ backgroundColor: check.background }}
            title={check.background}
          />
        </div>
      </div>

      {/* WCAG Compliance Badges */}
      <div className="flex gap-2 flex-wrap mb-4">
        <Badge label="AA" passed={check.meetsAA} tooltip="4.5:1 for normal text" />
        <Badge label="AA Large" passed={check.meetsAALarge} tooltip="3:1 for large text (18pt+)" />
        <Badge label="AAA" passed={check.meetsAAA} tooltip="7:1 for normal text" />
        <Badge label="AAA Large" passed={check.meetsAAALarge} tooltip="4.5:1 for large text" />
      </div>

      {/* Color Codes */}
      <div className="text-xs text-gray-600 dark:text-gray-400 font-mono font-bold flex gap-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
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
        px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shadow-sm border-2 transition-all duration-200 hover:shadow-md
        ${passed
          ? 'bg-gradient-to-r from-success/10 to-success/10 text-success-hover dark:from-success-hover/30 dark:to-success-hover/30 dark:text-success border-success/30 dark:border-success-hover'
          : 'bg-gradient-to-r from-danger/10 to-danger/10 text-danger-hover dark:from-danger-hover/30 dark:to-danger-hover/30 dark:text-danger border-danger/30 dark:border-danger-hover'
        }
      `}
      title={tooltip}
    >
      {label} {passed ? '✓' : '✗'}
    </span>
  );
}

