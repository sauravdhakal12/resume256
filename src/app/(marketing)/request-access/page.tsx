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
    <div className="flex flex-col min-h-screen bg-background">


      {/* Header Section */}
      <div className="relative pt-12 pb-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-10 h-10 text-muted-dark hover:text-foreground bg-surface hover:bg-surface-hover rounded-lg transition-all duration-200 border border-border hover:border-border-hover shadow-sm hover:shadow-md"
              aria-label="Go back"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">Join the Resume256</h1>
          </div>
        </div>
      </div>

      <div className="relative flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Intro Text */}
        <div className="text-center mb-12">
          <p className="text-lg text-muted dark:text-gray-400 max-w-xl mx-auto">
            Be among the first to experience privacy-first resume building with client-side encryption.
          </p>
        </div>

        {/* Form Card - matching landing page style */}
        <div className="relative">


          <div className="relative bg-surface rounded-xl border border-border shadow-xl p-8 sm:p-12">
            {formState === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-success-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Check Your Email!</h2>
                <p className="text-muted dark:text-gray-400 mb-8">
                  We&apos;ve sent a verification link to <strong className="text-foreground">{formData.email}</strong>.
                  Please click the link to verify your email address.
                </p>
                <p className="text-sm text-muted">
                  Didn&apos;t receive the email? Check your spam folder or try again in a few minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-normal text-muted dark:text-gray-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
                    placeholder="email@example.com"
                    disabled={formState === 'submitting'}
                  />
                  <p className="mt-2 text-sm text-muted">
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


          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-surface dark:bg-gray-900 border-t border-border text-muted py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
            <Link href="/" className="text-sm text-muted hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="hidden sm:inline text-muted-light">•</span>
            <Link href="/privacy" className="text-sm text-muted hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-gray-600">•</span>
            <Link href="/terms" className="text-sm text-muted hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-center text-sm text-muted">
            &copy; {new Date().getFullYear()} Resume256
          </p>
        </div>
      </footer>
    </div>
  );
}

