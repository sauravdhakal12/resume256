import Link from 'next/link';
import SignInButton from '@/components/SignInButton';
import HeroTemplatesShowcase from '@/components/HeroTemplatesShowcase';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40 dark:from-slate-50 dark:via-blue-50 dark:to-sky-100">
      {/* Registration Banner */}
      <div className="sticky top-0 z-50 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 border-b-4 border-yellow-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center">
            <p className="text-base sm:text-lg font-bold text-black">
              🚧 Registrations Are Not Open Yet
            </p>
            <p className="text-sm sm:text-base text-black/80 mt-1">
              We're putting the finishing touches on Resume256. Check back soon for early access!
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-start sm:items-center justify-center pt-20 sm:pt-0">
        {/* Enhanced Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Professional animated gradient orbs - much lighter */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-sky-200 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-teal-200 to-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>

          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column - Text Content */}
            <div className="relative">
              <div className="space-y-8">
                {/* Premium Badge */}
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 dark:from-blue-100 dark:via-sky-100 dark:to-teal-100 border-2 border-blue-700/50 dark:border-blue-200 text-white dark:text-blue-700 text-sm font-semibold animate-fade-in shadow-lg">
                  <div className="relative">
                    <svg className="w-5 h-5 text-white dark:text-blue-600 animate-pulse-glow" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <div className="absolute inset-0 bg-white/30 dark:bg-blue-400 rounded-full blur-md opacity-50 animate-pulse"></div>
                  </div>
                  <span className="font-bold">
                    Enterprise-Grade Encryption
                  </span>
                </div>

                {/* Massive Heading with Animation */}
                <h1 className="relative space-y-2">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-800 mb-3 tracking-tight leading-none">
                    Your Resume.
                  </div>
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black mb-3 tracking-tight leading-none">
                    <span className="relative inline-block">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500 animate-gradient">
                        Encrypted.
                      </span>
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/20 via-sky-400/20 to-teal-400/20 blur-2xl"></div>
                    </span>
                  </div>
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-800 tracking-tight leading-none">
                    Your Control.
                  </div>
                </h1>

                {/* Enhanced Subheading */}
                <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 leading-relaxed font-medium max-w-xl">
                  Create stunning resumes with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 font-bold">AES-256-GCM encryption</span>.
                  <br />
                  Your data. Your keys. Your privacy.
                </p>

                {/* Prominent CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <SignInButton variant="primary" size="lg" />
                  <Link
                    href="/demo"
                    className="hidden sm:inline-flex group relative items-center justify-center px-8 py-4 text-lg font-bold text-slate-700 bg-white rounded-xl hover:bg-slate-50 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-slate-200 hover:border-blue-300 transform hover:-translate-y-1 hover:scale-105"
                  >
                    <svg className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Demo
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-sky-500/0 to-teal-500/0 group-hover:from-blue-500/10 group-hover:via-sky-500/10 group-hover:to-teal-500/10 transition-all duration-300"></div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column - Live Templates Showcase with Premium Frame */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Multi-layer glow effect */}
              <div className="absolute -inset-8 bg-gradient-to-r from-blue-500/15 via-sky-500/15 to-teal-500/15 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/8 via-sky-400/8 to-teal-400/8 rounded-3xl blur-2xl"></div>

              {/* Glass frame container */}
              <div className="relative w-full flex justify-center lg:justify-end">
                <div className="relative p-6 bg-white/90 backdrop-blur-sm rounded-3xl border-2 border-blue-100 shadow-xl">
                  <HeroTemplatesShowcase />

                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-blue-400 rounded-tl-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-teal-400 rounded-br-3xl"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Security Visualization Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 to-sky-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border-2 border-blue-200 rounded-full text-blue-700 text-sm font-semibold mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              How Encryption Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Your Data, Your Control
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Your resume is encrypted with <span className="font-semibold text-slate-800">AES-256-GCM</span> directly in your browser before it ever reaches our servers. This means we never see your unencrypted data—not in transit, not in storage, not ever. You hold the only keys, giving you complete privacy and control over your professional information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 - Create */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-sky-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-md">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
                  1. Create Resume
                </h3>
                <p className="text-slate-600 text-center mb-4">
                  Build your resume with our intuitive editor. Choose from 7 professional themes.
                </p>
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-xs font-semibold">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                    In Your Browser
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 - Encrypt */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-teal-100">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-sky-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-md">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
                  2. Auto-Encrypt
                </h3>
                <p className="text-slate-600 text-center mb-4">
                  Your data is encrypted with AES-256-GCM in your browser before transmission.
                </p>
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-xs font-semibold">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    Client-Side Only
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 - Store */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-indigo-100">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-md">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
                  3. Secure Storage
                </h3>
                <p className="text-slate-600 text-center mb-4">
                  Only encrypted data is stored. We never see your unencrypted resume.
                </p>
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-indigo-700 text-xs font-semibold">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Zero-Knowledge
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 via-sky-500 to-teal-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Take Control of Your Resume Data?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join professionals who own their data and trust our encrypted platform to manage their career documents
          </p>
          <SignInButton variant="white" size="lg">
            <>
              Get Started
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          </SignInButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-center">
            <div>
              <h3 className="text-slate-100 font-semibold mb-4">Resume256</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Encrypted resume management with AES-256-GCM protection. You own your data and encryption keys. Create, customize, and share your resume with complete control.
              </p>
            </div>
            <div>
              <h3 className="text-slate-100 font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>End-to-End Encryption</li>
                <li>Multiple Resume Versions</li>
                <li>Professional Themes</li>
                <li>PDF Import & Export</li>
                <li>Encrypted Shareable Links</li>
              </ul>
            </div>
            <div>
              <h3 className="text-slate-100 font-semibold mb-4">Security</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>AES-256-GCM Encryption</li>
                <li>Web Crypto API</li>
                <li>End-to-End Encryption</li>
                <li>Client-Side Key Storage</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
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
              &copy; {new Date().getFullYear()} Resume256 • Built by{' '}
              <a
                href="https://hdcode.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-200 transition-colors underline decoration-slate-600 hover:decoration-slate-200"
              >
                hdcode.dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

