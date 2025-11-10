import Link from 'next/link';

export default function SecurityAudits() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Security Audits</h1>
          <p className="text-gray-600 dark:text-gray-300">Transparency through regular security reviews</p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8">

          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Commitment to Transparency</h2>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-4 mb-4">
              <p className="text-emerald-900 dark:text-emerald-200 font-semibold">
                🔒 Resume256 undergoes regular security audits to ensure your data remains protected with the highest standards.
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We believe in transparency about our security posture. This page publicly shares our security audit grades, key findings, grading methodology, and complete audit history.
            </p>
          </section>

          {/* Audit History */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Audit History</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              Below is our complete audit history, showing continuous improvement in our security posture over time.
            </p>

            {/* Timeline Container */}
            <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-8">

              {/* Audit 5 - Nov 8 (Latest) */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-800"></div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">A+</span>
                        <span className="text-xs px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full font-medium">Latest</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">November 8, 2025</p>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">94/100</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                    <p><span className="font-medium text-gray-900 dark:text-white">Findings:</span> 0 critical, 1 high, 2 medium, 2 low</p>
                    <p><span className="font-medium text-gray-900 dark:text-white">Highlights:</span> Zero vulnerabilities across 620 packages, rate limiting deployed, comprehensive security headers</p>
                  </div>
                </div>
              </div>

              {/* Audit 4 - Nov 6 */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800"></div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">A</span>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">November 6, 2025</p>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">90/100</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                    <p><span className="font-medium text-gray-900 dark:text-white">Findings:</span> 0 critical, 2 high, 3 medium, 2 low</p>
                    <p><span className="font-medium text-gray-900 dark:text-white">Highlights:</span> Strong security fundamentals with information disclosure and rate limiting improvements needed</p>
                  </div>
                </div>
              </div>

              {/* Audit 3 - Nov 4 */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-2 border-white dark:border-gray-800"></div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">A-</span>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">November 4, 2025</p>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">90/100</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                    <p><span className="font-medium text-gray-900 dark:text-white">Findings:</span> 1 critical (fixed), 3 high, 4 medium, 2 low</p>
                    <p><span className="font-medium text-gray-900 dark:text-white">Highlights:</span> Critical IDOR vulnerability in share links fixed, improved TypeScript type safety</p>
                  </div>
                </div>
              </div>

              {/* Audit 2 - Nov 1 Follow-up */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800"></div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">A</span>
                        <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">Follow-up</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">November 1, 2025</p>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">92/100</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                    <p><span className="font-medium text-gray-900 dark:text-white">Findings:</span> 0 critical, 2 high, 4 medium, 2 low</p>
                    <p><span className="font-medium text-gray-900 dark:text-white">Highlights:</span> All critical issues from initial audit resolved, TypeScript compilation errors fixed</p>
                  </div>
                </div>
              </div>

              {/* Audit 1 - Nov 1 Initial */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-orange-500 border-2 border-white dark:border-gray-800"></div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">B+</span>
                        <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full font-medium">Initial</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">November 1, 2025</p>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">85/100</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                    <p><span className="font-medium text-gray-900 dark:text-white">Findings:</span> 3 critical, 4 high, 5 medium, 3 low</p>
                    <p><span className="font-medium text-gray-900 dark:text-white">Highlights:</span> Excellent cryptographic fundamentals with critical logging issues requiring immediate attention</p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Grading Scale Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Understanding Our Security Grades</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Each audit receives a letter grade based on a comprehensive evaluation of our security posture. Here's what each grade means:
            </p>

            {/* Clean table-style grading scale */}
            <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 dark:bg-gray-800/50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Grade</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Score Range</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">A+</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Exceptional</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">95-100</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Zero critical vulnerabilities, excellent security across all areas</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">A</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Excellent</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">90-94</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Zero critical issues, strong security with minor improvements recommended</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">A-</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Very Good</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">85-89</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Zero critical issues, good security with some areas for enhancement</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-orange-600 dark:text-orange-400">B+</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Good</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">80-84</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Good security fundamentals with notable improvements needed</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">B</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Fair</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">75-79</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Fair security with multiple issues requiring attention</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-amber-600 dark:text-amber-400">C</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Adequate</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">70-74</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Adequate security but significant concerns present</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-red-600 dark:text-red-400">D</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Poor</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">60-69</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Poor security with major issues requiring immediate action</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800/30">
                    <td className="px-4 py-3">
                      <span className="text-lg font-bold text-red-700 dark:text-red-500">F</span>
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">Failing</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Below 60</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">Failing security posture with critical flaws</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Scoring Methodology */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Scoring Methodology</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Our security scores are calculated based on a comprehensive evaluation of multiple security categories,
              each weighted according to its importance:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Evaluation Categories</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-6">
              <li><strong>Cryptographic Implementation (35%)</strong> - Encryption strength, key management, zero-knowledge architecture</li>
              <li><strong>Authentication & Authorization (20%)</strong> - OAuth implementation, session management, access controls</li>
              <li><strong>API Security (15%)</strong> - Rate limiting, input validation, secure endpoints</li>
              <li><strong>Database Security (10%)</strong> - SQL injection prevention, parameterized queries, data isolation</li>
              <li><strong>Web Security Headers (10%)</strong> - CSP, HSTS, X-Frame-Options, security headers</li>
              <li><strong>Dependency Security (5%)</strong> - npm vulnerabilities, outdated packages, supply chain security</li>
              <li><strong>Code Quality (5%)</strong> - TypeScript errors, ESLint issues, best practices</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Vulnerability Impact</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>🔴 Critical (-20 points each):</strong> Complete system compromise, unauthorized access to all data, remote code execution</li>
              <li><strong>🟠 High (-10 points each):</strong> Unauthorized access to specific data, privilege escalation, significant information disclosure</li>
              <li><strong>🟡 Medium (-5 points each):</strong> Limited information disclosure, missing security controls, incomplete validation</li>
              <li><strong>🔵 Low (-2 points each):</strong> Minor information leaks, code quality issues, cosmetic security improvements</li>
            </ul>
          </section>

          {/* Security Policy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Security Policy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We maintain a comprehensive security policy that outlines our commitment to protecting your data and
              provides information on how to report security vulnerabilities.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="/.well-known/security.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm hover:shadow-md"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Security Policy
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Last updated: November 2025
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

