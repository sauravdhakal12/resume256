import Link from 'next/link';

export default function PrivacyPolicy() {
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Privacy Policy</h1>
          <p className="text-gray-600 dark:text-gray-300">Last updated: November 9, 2025</p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Introduction</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Welcome to Resume256. We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our encrypted resume management platform.
            </p>
          </section>

          {/* Zero-Knowledge Architecture */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Zero-Knowledge Architecture</h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 mb-4">
              <p className="text-blue-900 dark:text-blue-200 font-semibold">
                🔒 Your resume data is encrypted with AES-256-GCM in your browser before transmission. We never have access to your unencrypted resume content.
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our platform uses client-side encryption, meaning all encryption and decryption happens in your browser. Your encryption keys never leave your device, and we cannot decrypt your resume data even if we wanted to. This is a fundamental design principle of our system.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Information We Collect</h2>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. Account Information</h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 mb-4">
              <p className="text-blue-900 dark:text-blue-200 font-semibold">
                🔒 We store your GitHub numeric user ID (e.g., &quot;12345678&quot;) and email address for authentication and communication. We do NOT store your GitHub username or other profile information in our database.
              </p>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li><strong>GitHub User ID:</strong> A numeric identifier provided by GitHub (not personally identifiable)</li>
              <li><strong>Email address:</strong> Your email address from GitHub OAuth for account management and important notifications</li>
              <li><strong>Session tokens:</strong> Temporary JWT tokens stored in secure HTTP-only cookies</li>
              <li><strong>Limited profile data:</strong> We only store the minimum information necessary for authentication and communication</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. Encrypted Resume Data</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Encrypted resume content (we cannot read this data)</li>
              <li>Encrypted resume titles (we cannot read this data)</li>
              <li>Resume metadata (creation date, last modified date, theme selection)</li>
              <li>Share link tokens and aliases</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. Technical Information</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Browser type and version</li>
              <li>IP address (for security and authentication)</li>
              <li>Session information (stored in JWT tokens, not in database)</li>
              <li>Usage analytics (page views, feature usage)</li>
            </ul>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>To provide and maintain our resume management service</li>
              <li>To authenticate your identity and manage your account</li>
              <li>To store your encrypted resume data securely</li>
              <li>To generate and manage shareable links for your resumes</li>
              <li>To communicate important service updates, security alerts, and account notifications</li>
              <li>To improve our service and develop new features</li>
              <li>To detect and prevent security threats and abuse</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          {/* Data Storage and Security */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Data Storage and Security</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We implement industry-standard security measures to protect your data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>AES-256-GCM Encryption:</strong> All resume content is encrypted client-side before storage</li>
              <li><strong>Secure Database:</strong> Data is stored in Vercel Postgres with encryption at rest</li>
              <li><strong>HTTPS:</strong> All data transmission uses TLS/SSL encryption</li>
              <li><strong>Authentication:</strong> Secure OAuth 2.0 authentication via GitHub</li>
              <li><strong>Access Controls:</strong> Strict authorization checks ensure users can only access their own data</li>
            </ul>
          </section>

          {/* Data Sharing */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Data Sharing and Disclosure</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We do not sell, trade, or rent your information to third parties. We may share data only in the following circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>With Your Consent:</strong> When you explicitly share a resume via a shareable link</li>
              <li><strong>Service Providers:</strong> With trusted third-party services:
                <ul className="list-circle list-inside ml-6 mt-2 space-y-1">
                  <li>GitHub (OAuth authentication only - they already have your data)</li>
                  <li>Vercel (hosting and database - stores encrypted resume data, numeric user IDs, and email addresses)</li>
                </ul>
              </li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets (only encrypted data, numeric IDs, and email addresses would transfer)</li>
            </ul>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your Rights</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              You have the following rights regarding your personal data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Correction:</strong> Update or correct your information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and all associated data</li>
              <li><strong>Export:</strong> Download your encrypted resume data</li>
              <li><strong>Revoke Access:</strong> Disconnect GitHub authentication at any time</li>
            </ul>
          </section>

          {/* Cookies and Tracking */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cookies and Tracking</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We use essential cookies for authentication and session management. We do not use third-party advertising cookies or tracking pixels. You can control cookie preferences through your browser settings.
            </p>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Data Retention</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We retain your encrypted resume data for as long as your account is active. If you delete your account, all associated data will be permanently deleted within 30 days. Share links will be immediately invalidated upon account deletion.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong>Note:</strong> &quot;Deleting your account&quot; means deleting all your resumes, your user ID, and your email address from our database. Your GitHub account remains unaffected. You can revoke our app&apos;s access to your GitHub account at any time through GitHub&apos;s settings.
            </p>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Children&apos;s Privacy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our service is not intended for users under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
            </p>
          </section>

          {/* International Users */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">International Users</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our services are hosted on Vercel&apos;s global infrastructure. By using our service, you consent to the transfer of your data to the United States and other countries where our service providers operate. We ensure appropriate safeguards are in place for international data transfers.
            </p>
          </section>

          {/* Changes to Privacy Policy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Changes to This Privacy Policy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. Your continued use of the service after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              If you have any questions about this Privacy Policy or our data practices, please contact us through GitHub issues or by email.
            </p>
          </section>

        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            Home
          </Link>
          <Link href="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}

