import Link from 'next/link';
import NavigationHeader from '@/components/NavigationHeader';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <NavigationHeader
        title="Terms of Service"
        backHref="/"
        subtitle="Last updated: November 9, 2025"
      />

      {/* Agreement to Terms */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Agreement to Terms</h2>
        <p className="text-slate-700 leading-relaxed">
          By accessing or using Resume256 (&quot;the Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Service. We reserve the right to modify these Terms at any time, and your continued use of the Service constitutes acceptance of any changes.
        </p>
      </section>

      {/* Service Description */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Description</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          Resume256 is an encrypted resume creation, management, and sharing platform. The Service provides:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>Client-side AES-256-GCM encryption for resume data</li>
          <li>Multiple resume version management</li>
          <li>Professional resume themes and templates</li>
          <li>PDF import and export functionality</li>
          <li>Encrypted shareable links</li>
          <li>GitHub OAuth authentication</li>
        </ul>
      </section>

      {/* Account Registration */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Account Registration and Security</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          To use the Service, you must:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700 mb-4">
          <li>Have a valid GitHub account</li>
          <li>Be at least 13 years of age</li>
          <li>Provide accurate and complete information</li>
          <li>Maintain the security of your account credentials</li>
          <li>Notify us immediately of any unauthorized access</li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          You are responsible for all activities that occur under your account. We are not liable for any loss or damage arising from your failure to maintain account security.
        </p>
      </section>

      {/* Encryption and Data Ownership */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Encryption and Data Ownership</h2>
        <div className="border-l-4 border-green-600 pl-4 mb-4">
          <p className="text-slate-900 font-semibold">
            ✅ You own your data. Your encryption keys never leave your device. We cannot access your unencrypted resume content.
          </p>
        </div>
        <p className="text-slate-700 leading-relaxed mb-4">
          <strong>Important:</strong> Because of our zero-knowledge encryption architecture:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>We cannot recover your data if you lose access to your encryption keys</li>
          <li>We cannot decrypt your resume content, even if legally compelled to do so</li>
          <li>You are solely responsible for maintaining access to your encrypted data</li>
          <li>Clearing your browser data may result in permanent loss of access to your resumes</li>
        </ul>
      </section>

      {/* Acceptable Use */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Acceptable Use Policy</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          You agree not to use the Service to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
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
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Content Guidelines</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          While we cannot view your encrypted resume content, you are responsible for ensuring that:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>Your resume content is truthful and accurate</li>
          <li>You have the right to use any information included in your resume</li>
          <li>Your content does not violate any third-party rights</li>
          <li>You comply with all applicable employment and privacy laws</li>
        </ul>
      </section>

      {/* Shareable Links */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Shareable Links</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          When you create a shareable link:
        </p>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Anyone with the link can view your encrypted resume (decryption happens in their browser)</li>
            <li>You are responsible for controlling who has access to your share links</li>
            <li>You can revoke access by deleting the share link at any time</li>
            <li>Share links remain active until you delete them or delete your account</li>
            <li>We are not responsible for unauthorized sharing of your links by third parties</li>
          </ul>
      </section>

      {/* Fees and Payment */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Fees and Payment</h2>
        <div className="border-l-4 border-blue-600 pl-4 mb-4">
          <p className="text-slate-900 font-semibold">
            💰 Resume256 is currently free to use. All features are available at no cost.
          </p>
        </div>
        <p className="text-slate-700 leading-relaxed mb-4">
          <strong>Future Pricing:</strong> We reserve the right to introduce paid features, premium tiers, or subscription plans in the future. If we do:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>We will provide advance notice before implementing any pricing changes</li>
          <li>Existing users will be notified via email or in-app notification</li>
          <li>Core features currently available will remain accessible</li>
          <li>You will have the option to continue using free features or upgrade to paid plans</li>
          <li>No charges will be applied to your account without your explicit consent</li>
        </ul>
        <p className="text-slate-700 leading-relaxed mt-4">
          If paid features are introduced, payment terms, refund policies, and billing details will be clearly communicated at that time.
        </p>
      </section>

      {/* Intellectual Property */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Intellectual Property</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          <strong>Your Content:</strong> You retain all rights to your resume content. By using the Service, you grant us a limited license to store and transmit your encrypted data solely for the purpose of providing the Service.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Our Content:</strong> The Service, including its design, code, templates, themes, and documentation, is owned by Resume256 and protected by copyright and other intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of the Service without permission.
        </p>
      </section>

      {/* Service Availability */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Availability and Modifications</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          We strive to provide reliable service, but we do not guarantee:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>Uninterrupted or error-free operation</li>
          <li>That the Service will meet your specific requirements</li>
          <li>That defects will be corrected immediately</li>
          <li>Availability during maintenance or upgrades</li>
        </ul>
        <p className="text-slate-700 leading-relaxed mt-4">
          We reserve the right to modify, suspend, or discontinue any part of the Service at any time with or without notice. We are not liable for any modification, suspension, or discontinuation of the Service.
        </p>
      </section>

      {/* Disclaimer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Disclaimer</h2>
        <div className="border-l-4 border-yellow-600 pl-4">
          <p className="text-slate-900 font-semibold mb-2">
            Important Notice
          </p>
          <p className="text-slate-700">
            Resume256 is provided &quot;as is&quot; without any warranties. We do our best to keep the service running smoothly, but we cannot guarantee it will always be available, error-free, or that your data will never be lost. Please keep backups of important information.
          </p>
        </div>
      </section>

      {/* Limitation of Liability */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          Resume256 is not liable for:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-700">
          <li>Loss of data or inability to access your resumes</li>
          <li>Service interruptions or downtime</li>
          <li>Unauthorized access to your account</li>
          <li>Errors or issues with the service</li>
          <li>Any damages from using or being unable to use the service</li>
        </ul>
      </section>

      {/* Termination */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Termination</h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          <strong>By You:</strong> You may terminate your account at any time by deleting it through the Service. Upon termination, your encrypted data will be permanently deleted within 30 days.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>By Us:</strong> We may suspend or terminate your account immediately if you violate these Terms, engage in fraudulent activity, or for any other reason at our discretion. We will attempt to provide notice when possible, but are not obligated to do so.
        </p>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
        <p className="text-slate-700 leading-relaxed">
          If you have any questions about these Terms of Service, please contact us at{' '}
          <a href="mailto:resume256@protonmail.com" className="text-blue-600 hover:text-blue-700 hover:underline">
            resume256@protonmail.com
          </a>.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
            <Link href="/" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
              Home
            </Link>
            <span className="hidden sm:inline text-slate-600">•</span>
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-slate-600">•</span>
            <Link href="/terms" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-center text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Resume256
          </p>
        </div>
      </footer>
    </div>
  );
}

