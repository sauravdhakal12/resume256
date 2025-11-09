import Link from 'next/link';

export default function TermsOfService() {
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Terms of Service</h1>
          <p className="text-gray-600 dark:text-gray-300">Last updated: November 9, 2025</p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Agreement to Terms</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              By accessing or using Resume256 (&quot;the Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Service. We reserve the right to modify these Terms at any time, and your continued use of the Service constitutes acceptance of any changes.
            </p>
          </section>

          {/* Service Description */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Service Description</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Resume256 is an encrypted resume creation, management, and sharing platform. The Service provides:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Client-side AES-256-GCM encryption for resume data</li>
              <li>Multiple resume version management</li>
              <li>Professional resume themes and templates</li>
              <li>PDF import and export functionality</li>
              <li>Encrypted shareable links</li>
              <li>GitHub OAuth authentication</li>
            </ul>
          </section>

          {/* Account Registration */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Account Registration and Security</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              To use the Service, you must:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Have a valid GitHub account</li>
              <li>Be at least 13 years of age</li>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You are responsible for all activities that occur under your account. We are not liable for any loss or damage arising from your failure to maintain account security.
            </p>
          </section>

          {/* Encryption and Data Ownership */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Encryption and Data Ownership</h2>
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mb-4">
              <p className="text-green-900 dark:text-green-200 font-semibold">
                ✅ You own your data. Your encryption keys never leave your device. We cannot access your unencrypted resume content.
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              <strong>Important:</strong> Because of our zero-knowledge encryption architecture:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>We cannot recover your data if you lose access to your encryption keys</li>
              <li>We cannot decrypt your resume content, even if legally compelled to do so</li>
              <li>You are solely responsible for maintaining access to your encrypted data</li>
              <li>Clearing your browser data may result in permanent loss of access to your resumes</li>
            </ul>
          </section>

          {/* Acceptable Use */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Acceptable Use Policy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              You agree not to use the Service to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on intellectual property rights of others</li>
              <li>Upload malicious code, viruses, or harmful content</li>
              <li>Attempt to gain unauthorized access to the Service or other users&apos; accounts</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Use automated systems (bots, scrapers) without permission</li>
              <li>Impersonate any person or entity</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Store or share illegal, fraudulent, or misleading content</li>
            </ul>
          </section>

          {/* Content Guidelines */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Content Guidelines</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              While we cannot view your encrypted resume content, you are responsible for ensuring that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Your resume content is truthful and accurate</li>
              <li>You have the right to use any information included in your resume</li>
              <li>Your content does not violate any third-party rights</li>
              <li>You comply with all applicable employment and privacy laws</li>
            </ul>
          </section>

          {/* Shareable Links */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Shareable Links</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              When you create a shareable link:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Anyone with the link can view your encrypted resume (decryption happens in their browser)</li>
              <li>You are responsible for controlling who has access to your share links</li>
              <li>You can revoke access by deleting the share link at any time</li>
              <li>Share links remain active until you delete them or delete your account</li>
              <li>We are not responsible for unauthorized sharing of your links by third parties</li>
            </ul>
          </section>

          {/* Fees and Payment */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Fees and Payment</h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 mb-4">
              <p className="text-blue-900 dark:text-blue-200 font-semibold">
                💰 Resume256 is currently free to use. All features are available at no cost.
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              <strong>Future Pricing:</strong> We reserve the right to introduce paid features, premium tiers, or subscription plans in the future. If we do:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>We will provide advance notice before implementing any pricing changes</li>
              <li>Existing users will be notified via email or in-app notification</li>
              <li>Core features currently available will remain accessible</li>
              <li>You will have the option to continue using free features or upgrade to paid plans</li>
              <li>No charges will be applied to your account without your explicit consent</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              If paid features are introduced, payment terms, refund policies, and billing details will be clearly communicated at that time.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Intellectual Property</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              <strong>Your Content:</strong> You retain all rights to your resume content. By using the Service, you grant us a limited license to store and transmit your encrypted data solely for the purpose of providing the Service.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong>Our Content:</strong> The Service, including its design, code, templates, themes, and documentation, is owned by Resume256 and protected by copyright and other intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of the Service without permission.
            </p>
          </section>

          {/* Service Availability */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Service Availability and Modifications</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We strive to provide reliable service, but we do not guarantee:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Uninterrupted or error-free operation</li>
              <li>That the Service will meet your specific requirements</li>
              <li>That defects will be corrected immediately</li>
              <li>Availability during maintenance or upgrades</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              We reserve the right to modify, suspend, or discontinue any part of the Service at any time with or without notice. We are not liable for any modification, suspension, or discontinuation of the Service.
            </p>
          </section>

          {/* Disclaimer of Warranties */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Disclaimer of Warranties</h2>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4">
              <p className="text-yellow-900 dark:text-yellow-200 font-semibold uppercase mb-2">
                Important Legal Notice
              </p>
              <p className="text-yellow-900 dark:text-yellow-200 text-sm">
                THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE SECURE, ERROR-FREE, OR THAT DATA LOSS WILL NOT OCCUR.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, RESUME256 SHALL NOT BE LIABLE FOR:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Any indirect, incidental, special, consequential, or punitive damages</li>
              <li>Loss of profits, data, use, or goodwill</li>
              <li>Service interruptions or data loss</li>
              <li>Unauthorized access to your account or data</li>
              <li>Errors or omissions in content</li>
              <li>Any damages arising from your use or inability to use the Service</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              Our total liability shall not exceed the amount you paid us in the past 12 months, or $100, whichever is greater.
            </p>
          </section>

          {/* Indemnification */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Indemnification</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You agree to indemnify, defend, and hold harmless Resume256, its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses (including legal fees) arising from your use of the Service, violation of these Terms, or infringement of any third-party rights.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Termination</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              <strong>By You:</strong> You may terminate your account at any time by deleting it through the Service. Upon termination, your encrypted data will be permanently deleted within 30 days.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong>By Us:</strong> We may suspend or terminate your account immediately if you violate these Terms, engage in fraudulent activity, or for any other reason at our discretion. We will attempt to provide notice when possible, but are not obligated to do so.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Governing Law and Disputes</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to conflict of law principles. Any disputes arising from these Terms or the Service shall be resolved through binding arbitration, except where prohibited by law.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You agree to waive any right to a jury trial or to participate in a class action lawsuit.
            </p>
          </section>

          {/* Severability */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Severability</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
            </p>
          </section>

          {/* Entire Agreement */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Entire Agreement</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              These Terms, together with our Privacy Policy, constitute the entire agreement between you and Resume256 regarding the Service and supersede all prior agreements and understandings.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Contact Information</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              If you have any questions about these Terms of Service, please contact us through GitHub issues or by email.
            </p>
          </section>

        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            Home
          </Link>
          <Link href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}

