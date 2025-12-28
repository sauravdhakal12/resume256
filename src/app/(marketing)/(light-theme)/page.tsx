import Link from 'next/link';
import { Button } from '@/components/ui';
import HeroTemplatesShowcase from '@/components/marketing/HeroTemplatesShowcase';
import ScrambleText from '@/components/marketing/ScrambleText';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-brand-primary/5 to-brand-accent/10 dark:from-gray-900 dark:via-brand-primary/5 dark:to-brand-accent/10">

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-start sm:items-center justify-center pt-20 sm:pt-0">
        {/* Elegant Decorative Background - Luxury with Depth */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Refined gradient orbs - subtle and sophisticated */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-accent/20 to-brand-primary-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/15 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#a855f708_1px,transparent_1px),linear-gradient(to_bottom,#a855f708_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Column - Text Content */}
            <div className="relative">
              <div className="space-y-6">
                {/* Heading with Signature Animation */}
                <h1 className="relative">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
                    <span className="relative inline-block">
                      <ScrambleText
                        text="Private"
                        className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-hover via-brand-primary-hover to-brand-accent-hover"
                        scrambleSpeed={30}
                        encryptSpeed={100}
                        decryptSpeed={200}
                        encryptedPause={400}
                      />
                      <div className="absolute -inset-2 bg-gradient-to-r from-brand-primary-light/15 via-brand-primary-light/15 to-brand-accent-light/15 blur-xl"></div>
                    </span>
                    <span className="text-gray-900 dark:text-white"> Resumes.</span>
                  </div>
                </h1>

                {/* Elegant Subheading with Inline Link */}
                <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                  Create professional resumes. <Link href="/how-it-works" className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-hover via-brand-primary-hover to-brand-accent-hover font-bold hover:from-brand-primary-hover hover:via-brand-primary-hover hover:to-brand-accent-hover transition-all duration-300 cursor-pointer">Privately.</Link>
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
                    className="hidden sm:inline-flex w-full sm:w-auto rounded-full !px-7 !py-3.5 !h-[52px] !min-h-[52px] !box-border !leading-none !bg-white !border-0 !text-gray-900 !ring-2 !ring-gray-200 hover:!ring-brand-accent-light"
                  >
                    View Demo
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Premium Template Showcase */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Refined glow effect - balanced */}
              <div className="absolute -inset-8 bg-gradient-to-r from-brand-primary/12 via-brand-primary/12 to-brand-accent/10 rounded-3xl blur-3xl"></div>
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-primary-light/8 via-brand-primary-light/8 to-brand-accent-light/8 rounded-3xl blur-2xl"></div>

              {/* Clean glass frame */}
              <div className="relative w-full flex justify-center lg:justify-end">
                <div className="relative p-8 bg-white/95 backdrop-blur-sm rounded-2xl border border-gray-200/60 shadow-2xl shadow-gray-200/50">
                  <HeroTemplatesShowcase />

                  {/* Refined corner accents - luxury style */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-brand-primary-light/60 rounded-tl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-brand-accent-light/60 rounded-br-2xl"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-center">
            <div>
              <h3 className="text-gray-100 font-bold mb-4">Resume256</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Encrypted resume management with AES-256-GCM protection. You own your data and encryption keys. Create, customize, and share your resume with complete control.
              </p>
            </div>
            <div>
              <h3 className="text-gray-100 font-bold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>End-to-End Encryption</li>
                <li>Multiple Resume Versions</li>
                <li>Professional Themes</li>
                <li>PDF Import & Export</li>
                <li>Encrypted Shareable Links</li>
              </ul>
            </div>
            <div>
              <h3 className="text-gray-100 font-bold mb-4">Security</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/how-it-works" className="hover:text-gray-200 transition-colors underline">
                    How It Works
                  </Link>
                </li>
                <li>AES-256-GCM Encryption</li>
                <li>Web Crypto API</li>
                <li>Zero-Knowledge Architecture</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
              <Link href="/privacy" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
                Privacy Policy
              </Link>
              <span className="hidden sm:inline text-gray-600">•</span>
              <Link href="/terms" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
                Terms of Service
              </Link>
            </div>
            <div className="flex justify-center items-center gap-6 mb-6">
              <a
                href="https://github.com/resume256"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-100 transition-colors"
                aria-label="Visit us on GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/resume256"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-100 transition-colors"
                aria-label="Follow us on LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.348c-.009.015-.021.029-.03.042h.03v-.042c.418-.645 1.162-1.571 2.828-1.571 2.065 0 3.615 1.348 3.615 4.253v5.616zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.77-1.704 1.963-1.704 1.192 0 1.915.753 1.929 1.704 0 .946-.737 1.704-1.977 1.704zm1.582 11.597H3.635V9.859h3.284v10.593zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
              <a
                href="mailto:resume256@protonmail.com"
                className="text-gray-400 hover:text-gray-100 transition-colors"
                aria-label="Email us"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                  <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                </svg>
              </a>
            </div>
            <p className="text-center text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Resume256
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

