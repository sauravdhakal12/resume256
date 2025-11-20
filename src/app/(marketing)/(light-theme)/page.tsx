import Link from 'next/link';
import { Button } from '@/components/ui';
import HeroTemplatesShowcase from '@/components/marketing/HeroTemplatesShowcase';
import ScrambleText from '@/components/marketing/ScrambleText';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-blue-100/50 dark:from-slate-50 dark:via-blue-50 dark:to-sky-100">

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-start sm:items-center justify-center pt-20 sm:pt-0">
        {/* Elegant Decorative Background - Luxury with Depth */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Refined gradient orbs - subtle and sophisticated */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-sky-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-sky-200/25 to-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-teal-200/20 to-sky-300/15 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Column - Text Content */}
            <div className="relative">
              <div className="space-y-8">
                {/* Heading with Signature Animation */}
                <h1 className="relative">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
                    <span className="relative inline-block">
                      <ScrambleText
                        text="Private"
                        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-600"
                        scrambleSpeed={50}
                        encryptSpeed={100}
                        decryptSpeed={120}
                        encryptedPause={1500}
                      />
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/15 to-sky-400/15 blur-xl"></div>
                    </span>
                    <span className="text-slate-900"> Resumes.</span>
                  </div>
                </h1>

                {/* Elegant Subheading with Inline Link */}
                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                  Create professional resumes. <Link href="/how-it-works" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-600 font-semibold hover:from-blue-700 hover:to-sky-700 transition-all duration-300 cursor-pointer">Privately.</Link>
                </p>

                {/* Streamlined CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant="primary"
                    size="md"
                    href="/handler/signin"
                    className="w-full sm:w-auto rounded-full !px-7 !py-3.5 !h-[52px] !min-h-[52px] !box-border !leading-none"
                    iconAfter={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    }
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    href="/demo"
                    className="hidden sm:inline-flex w-full sm:w-auto rounded-full !px-7 !py-3.5 !h-[52px] !min-h-[52px] !box-border !leading-none !bg-white !border-0 !text-slate-900 !ring-2 !ring-gray-200 hover:!ring-sky-400"
                  >
                    View Demo
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Premium Template Showcase */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Refined glow effect - balanced */}
              <div className="absolute -inset-8 bg-gradient-to-r from-blue-500/12 via-sky-500/12 to-teal-500/10 rounded-3xl blur-3xl"></div>
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-400/8 to-sky-400/8 rounded-3xl blur-2xl"></div>

              {/* Clean glass frame */}
              <div className="relative w-full flex justify-center lg:justify-end">
                <div className="relative p-8 bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-2xl shadow-slate-200/50">
                  <HeroTemplatesShowcase />

                  {/* Refined corner accents - luxury style */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-blue-400/60 rounded-tl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-sky-400/60 rounded-br-2xl"></div>
                </div>
              </div>
            </div>

          </div>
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
                <li>
                  <Link href="/how-it-works" className="hover:text-slate-200 transition-colors underline">
                    How It Works
                  </Link>
                </li>
                <li>AES-256-GCM Encryption</li>
                <li>Web Crypto API</li>
                <li>Zero-Knowledge Architecture</li>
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
            </div>
            <p className="text-center text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Resume256
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Request Access Button */}
      {isFeatureEnabled(Feature.REQUEST_ACCESS) && (
        <Link
          href="/request-access"
          className="fixed bottom-8 right-8 z-50 group"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-2 bg-gradient-primary rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity"></div>

            {/* Button */}
            <div className="relative flex items-center gap-3 px-6 py-4 bg-gradient-primary text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="hidden sm:inline">Request Access</span>
              <span className="sm:hidden">Request</span>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}

