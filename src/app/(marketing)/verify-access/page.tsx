'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

type VerificationState = 'verifying' | 'success' | 'error' | 'already-verified';

function VerifyAccessContent() {
  const searchParams = useSearchParams();
  const [state, setState] = useState<VerificationState>('verifying');
  const [message, setMessage] = useState('');
  const [userName, setUserName] = useState('');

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

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setState('error');
      setMessage('No verification token provided');
      return;
    }

    // Verify the token
    fetch(`/api/alpha-access/verify?token=${token}`)
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Verification failed');
        }

        if (data.alreadyVerified) {
          setState('already-verified');
          setMessage(data.message);
          setUserName(data.name || '');
        } else {
          setState('success');
          setMessage(data.message);
          setUserName(data.name || '');
        }
      })
      .catch((error) => {
        setState('error');
        setMessage(error instanceof Error ? error.message : 'Verification failed');
      });
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-brand-primary/5 to-brand-accent/10">
      {/* Elegant Decorative Background - matching landing page */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Refined gradient orbs - subtle and sophisticated */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-accent/20 to-brand-primary-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-brand-primary/20 to-brand-accent-light/15 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#a855f708_1px,transparent_1px),linear-gradient(to_bottom,#a855f708_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Card with glow effect - matching landing page */}
        <div className="relative">
          {/* Refined glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary/12 via-brand-primary/12 to-brand-accent/10 rounded-3xl blur-2xl"></div>

          <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl shadow-gray-200/50 p-8 sm:p-12 border border-gray-200/60">
          {state === 'verifying' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 border-4 border-brand-primary-hover border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Verifying...</h2>
              <p className="text-gray-600">Please wait while we verify your email address.</p>
            </div>
          )}

          {state === 'success' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-success-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {userName ? `Welcome, ${userName}!` : 'Email Verified!'}
              </h2>
              <p className="text-gray-600 mb-8">{message}</p>
              <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-6 mb-8">
                <h3 className="font-bold text-gray-900 mb-2">What happens next?</h3>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-brand-primary-hover mr-2">1.</span>
                    <span>We&apos;ll review your request</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-hover mr-2">2.</span>
                    <span>You&apos;ll receive an approval email with sign-in instructions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-hover mr-2">3.</span>
                    <span>Set your password and start creating encrypted resumes!</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-brand-primary-hover text-white font-bold rounded-lg hover:bg-brand-primary-hover transition-colors"
              >
                Back to Home
              </Link>
            </div>
          )}

          {state === 'already-verified' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-brand-primary-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Already Verified</h2>
              <p className="text-gray-600 mb-8">{message}</p>
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-brand-primary-hover text-white font-bold rounded-lg hover:bg-brand-primary-hover transition-colors"
              >
                Back to Home
              </Link>
            </div>
          )}

          {state === 'error' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-danger-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Verification Failed</h2>
              <p className="text-gray-600 mb-8">{message}</p>
              <div className="space-x-4">
                <Link
                  href="/request-access"
                  className="inline-block px-6 py-3 bg-brand-primary-hover text-white font-bold rounded-lg hover:bg-brand-primary-hover transition-colors"
                >
                  Request Access Again
                </Link>
                <Link
                  href="/"
                  className="inline-block px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          )}

            {/* Refined corner accents - luxury style */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-brand-primary-light/60 rounded-tl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-brand-secondary/60 rounded-br-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyAccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-100 to-brand-primary/10 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-primary-hover border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <VerifyAccessContent />
    </Suspense>
  );
}

