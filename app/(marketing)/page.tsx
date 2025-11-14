import Link from 'next/link';
import { Button } from '@/components/ui';
import HeroTemplatesShowcase from '@/components/HeroTemplatesShowcase';
import ScrambleText from '@/components/ScrambleText';

export default function Home() {
  // Disable CTA buttons in production
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40 dark:from-slate-50 dark:via-blue-50 dark:to-sky-100">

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
                {/* Massive Heading with Animation */}
                <h1 className="relative space-y-2">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black mb-3 tracking-tight leading-none">
                    <span className="relative inline-block">
                      <ScrambleText
                        text="Private"
                        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500 animate-gradient"
                        scrambleSpeed={50}
                        encryptSpeed={100}
                        decryptSpeed={120}
                        encryptedPause={1500}
                      />
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/20 via-sky-400/20 to-teal-400/20 blur-2xl"></div>
                    </span>
                    <span className="text-slate-800"> Resumes.</span>
                  </div>
                </h1>

                {/* Enhanced Subheading */}
                <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-medium max-w-xl">
                  Create professional resumes. <Link href="/how-it-works" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 font-bold hover:from-blue-700 hover:to-teal-600 transition-all duration-300 cursor-pointer underline decoration-2 decoration-blue-400/50 hover:decoration-blue-600">Privately.</Link>
                </p>

                {/* Prominent CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant="primary"
                    size="lg"
                    href={isDevelopment ? "/handler/signin" : undefined}
                    disabled={!isDevelopment}
                    title={!isDevelopment ? "Registrations opening soon" : undefined}
                    className="w-full sm:w-auto"
                    icon={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    }
                    iconAfter={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    }
                  >
                    Create Your Resume
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    href="/demo"
                    className="hidden sm:inline-flex"
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    }
                    iconAfter={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    }
                  >
                    View Demo
                  </Button>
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
    </div>
  );
}

