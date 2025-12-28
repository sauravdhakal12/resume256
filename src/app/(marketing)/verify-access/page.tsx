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
    <div className="min-h-screen bg-background">


      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Card with glow effect - matching landing page */}
        <div className="relative">


          <div className="relative bg-surface rounded-xl shadow-xl p-8 sm:p-12 border border-border">
            {state === 'verifying' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 border-4 border-brand-primary-hover border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Verifying...</h2>
                <p className="text-muted">Please wait while we verify your email address.</p>
              </div>
            )}

            {state === 'success' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-success-hover" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {userName ? `Welcome, ${userName}!` : 'Email Verified!'}
                </h2>
                <p className="text-muted mb-8">{message}</p>
                <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-foreground mb-2">What happens next?</h3>
                  <ul className="text-left text-muted space-y-2">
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
                <h2 className="text-2xl font-bold text-foreground mb-4">Already Verified</h2>
                <p className="text-muted mb-8">{message}</p>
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
                <h2 className="text-2xl font-bold text-foreground mb-4">Verification Failed</h2>
                <p className="text-muted mb-8">{message}</p>
                <div className="space-x-4">
                  <Link
                    href="/request-access"
                    className="inline-block px-6 py-3 bg-brand-primary-hover text-white font-bold rounded-lg hover:bg-brand-primary-hover transition-colors"
                  >
                    Request Access Again
                  </Link>
                  <Link
                    href="/"
                    className="inline-block px-6 py-3 bg-brand-tertiary-bg text-brand-tertiary font-bold rounded-lg hover:bg-brand-tertiary-hover/20 transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}


          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyAccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-primary-hover border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <VerifyAccessContent />
    </Suspense>
  );
}

