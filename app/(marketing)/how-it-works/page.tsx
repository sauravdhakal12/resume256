import Link from 'next/link';
import { Metadata } from 'next';
import NavigationHeader from '@/components/NavigationHeader';

export const metadata: Metadata = {
  title: 'How Encryption Works - Resume256',
  description: 'Learn how Resume256 uses AES-256-GCM client-side encryption to protect your resume data with zero-knowledge architecture.',
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <NavigationHeader
        title="How It Works"
        backHref="/"
        subtitle="Learn how Resume256 protects your data with client-side encryption"
      />

      {/* Hero Section */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Client-Side Encryption
          </h1>
          <p className="text-lg text-slate-700 leading-relaxed mb-3">
            Your resume is encrypted directly in your browser before it reaches our servers.
            We never see your unencrypted data—not in transit, not in storage, not ever.
            You hold the only keys.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            Think of it like putting your resume in a locked box before sending it. Only you have the key,
            and we only store the locked box.
          </p>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">How It Works</h2>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Create Your Resume</h3>
                <p className="text-slate-700">
                  Build your resume using our editor. Choose from 19 professional templates.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Automatic Encryption</h3>
                <p className="text-slate-700">
                  Your data is encrypted with AES-256-GCM in your browser before transmission.
                  The encryption happens automatically—you don't need to do anything.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Secure Storage</h3>
                <p className="text-slate-700">
                  Only encrypted data is stored on our servers. We cannot decrypt your resume without your keys.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Technical Details</h2>

          <div className="space-y-6">
            {/* AES-256-GCM */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">AES-256-GCM Encryption</h3>
              <p className="text-slate-700 leading-relaxed mb-2">
                We use Advanced Encryption Standard (AES) with 256-bit keys in Galois/Counter Mode (GCM).
                This is a widely-adopted encryption standard that's been extensively tested and reviewed by
                security experts worldwide.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>What this means:</strong> Your data is scrambled using a very strong method that would take
                billions of years to crack with current technology. The "256-bit" refers to the key length—longer
                keys are harder to break. GCM mode ensures that not only is your data encrypted, but any tampering
                with it can be detected.
              </p>
            </div>

            {/* Web Crypto API */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Web Crypto API</h3>
              <p className="text-slate-700 leading-relaxed mb-2">
                All encryption operations use the browser's native Web Crypto API, which provides
                cryptographically secure operations. Encryption happens at the hardware level when possible,
                and keys are stored securely in your browser's IndexedDB.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>What this means:</strong> We use your browser's built-in security features rather than
                custom code. This is safer because browser security is maintained by large teams of security
                experts. Your encryption keys are stored locally on your device in a secure database that only
                your browser can access.
              </p>
            </div>

            {/* Zero-Knowledge Architecture */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Zero-Knowledge Architecture</h3>
              <p className="text-slate-700 leading-relaxed mb-2">
                Your encryption keys never leave your device. We have zero knowledge of your unencrypted data.
                Even if our servers were compromised, your resume data would remain secure because we only
                store encrypted ciphertext that cannot be decrypted without your keys.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>What this means:</strong> We literally cannot read your resume, even if we wanted to.
                The encryption happens on your computer before anything is sent to us. If someone hacked our
                servers, they would only find encrypted gibberish that's useless without your keys, which never
                leave your device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                What happens if I lose my encryption key?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                We cannot recover your data if you lose your encryption key. This is the tradeoff of zero-knowledge
                encryption—we can't help you because we never had access to your unencrypted data in the first place.
                Your keys are stored in your browser's local storage. We recommend exporting and backing up your keys
                in a secure location (like a password manager or encrypted USB drive).
              </p>
            </div>

            {/* FAQ 2 */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Can Resume256 employees see my resume?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                No. Your resume is encrypted in your browser before it reaches our servers. We only store encrypted
                data that we cannot decrypt. Even our system administrators cannot read your resume. This is a
                fundamental design principle of our system—we built it so that we can't access your data, even if
                we wanted to.
              </p>
            </div>

            {/* FAQ 3 */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                How do shareable links work?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                When you create a shareable link, a unique decryption key is embedded in the URL after the # symbol.
                This part of the URL never gets sent to our servers—it stays in the recipient's browser and is used
                to decrypt the resume on their device. Think of it like sending someone a locked box along with the
                key to open it, but the key is invisible to anyone in between.
              </p>
            </div>

            {/* FAQ 4 */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Is this encryption audited?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Yes. We conduct regular security audits of our encryption implementation. You can view our{' '}
                <Link href="/security-audits" className="text-blue-600 hover:text-blue-700 underline">
                  security audit reports
                </Link>{' '}
                for detailed findings and our security posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-700 mb-6">
            Create your encrypted resume today.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            Get Started
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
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
            <span className="hidden sm:inline text-slate-600">•</span>
            <Link href="/security-audits" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
              Security Audits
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

