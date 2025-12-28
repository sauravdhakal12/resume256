'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { Feature, isFeatureEnabled } from '@/lib/config/features';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function RequestAccessPage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
  });

  // Check if feature is enabled, redirect if not
  useEffect(() => {
    if (!isFeatureEnabled(Feature.REQUEST_ACCESS)) {
      router.push('/');
    } else {
      setIsChecking(false);
    }
  }, [router]);

  // Force light theme for this page
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      html { color-scheme: light !important; }
      :root { --background: #ffffff !important; --foreground: #171717 !important; }
      @media (prefers-color-scheme: dark) {
        :root { --background: #ffffff !important; --foreground: #171717 !important; }
        /* Force form inputs to stay light */
        input[type="text"],
        input[type="email"],
        input[type="tel"],
        input[type="url"],
        input[type="checkbox"],
        textarea,
        select {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
          color: #0f172a !important;
        }
        input::placeholder,
        textarea::placeholder {
          color: #94a3b8 !important;
        }
      }
      html, body { background-color: #ffffff !important; color: #171717 !important; }
    `;
    document.head.appendChild(style);

    // Set meta tags
    const colorScheme = document.createElement('meta');
    colorScheme.name = 'color-scheme';
    colorScheme.content = 'light';
    document.head.appendChild(colorScheme);

    const themeColor = document.createElement('meta');
    themeColor.name = 'theme-color';
    themeColor.content = '#ffffff';
    document.head.appendChild(themeColor);

    return () => {
      document.head.removeChild(style);
      document.head.removeChild(colorScheme);
      document.head.removeChild(themeColor);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/alpha-access/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setFormState('success');
    } catch (error) {
      setFormState('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Don't render anything while checking feature flag
  if (isChecking) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-100 via-brand-primary/5 to-brand-accent/10">
      {/* Elegant Decorative Background - matching landing page */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Refined gradient orbs - subtle and sophisticated */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-accent/20 to-brand-primary-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/15 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#a855f708_1px,transparent_1px),linear-gradient(to_bottom,#a855f708_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      {/* Header Section */}
      <div className="relative pt-12 pb-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-10 h-10 text-gray-600 hover:text-gray-900 bg-white/80 hover:bg-white rounded-lg transition-all duration-200 backdrop-blur-sm border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md"
              aria-label="Go back"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Join the Resume256</h1>
          </div>
        </div>
      </div>

      <div className="relative flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Intro Text */}
        <div className="text-center mb-12">
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Be among the first to experience privacy-first resume building with client-side encryption.
          </p>
        </div>

        {/* Form Card - matching landing page style */}
        <div className="relative">
          {/* Refined glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary/12 via-brand-primary/12 to-brand-accent/10 rounded-3xl blur-2xl"></div>

          <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl border border-gray-200/60 shadow-2xl shadow-gray-200/50 p-8 sm:p-12">
            {formState === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-success-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Check Your Email!</h2>
                <p className="text-gray-600 mb-8">
                  We&apos;ve sent a verification link to <strong className="text-gray-900">{formData.email}</strong>.
                  Please click the link to verify your email address.
                </p>
                <p className="text-sm text-gray-500">
                  Didn&apos;t receive the email? Check your spam folder or try again in a few minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-normal text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all bg-white text-gray-900 placeholder:text-gray-400"
                    placeholder="email@example.com"
                    disabled={formState === 'submitting'}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Email verification will be required.
                  </p>
                </div>

                {/* Error Message */}
                {formState === 'error' && (
                  <div className="p-4 bg-danger/5 border border-danger/20 rounded-lg">
                    <p className="text-sm text-danger-hover">{errorMessage}</p>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full"
                >
                  {formState === 'submitting' ? 'Submitting...' : 'Request Access'}
                </Button>
              </form>
            )}

            {/* Refined corner accents - luxury style */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-brand-primary-light/60 rounded-tl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-brand-accent-light/60 rounded-br-2xl"></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
            <Link href="/" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
              Home
            </Link>
            <span className="hidden sm:inline text-gray-600">•</span>
            <Link href="/privacy" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-gray-600">•</span>
            <Link href="/terms" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Resume256
          </p>
        </div>
      </footer>
    </div>
  );
}

