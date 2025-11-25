import Link from 'next/link';
import { Button } from '@/components/ui';

export default function SignInPage() {
  // Redirect to Stack Auth sign-in page
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-primary-bg via-brand-accent-bg to-brand-secondary-bg">
      <div className="max-w-md w-full space-y-8 p-8 bg-surface rounded-2xl shadow-2xl border border-border">
        <div>
          <Link href="/" className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </Link>
          <h2 className="text-center text-3xl font-bold text-foreground tracking-tight">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-sm text-muted">
            Sign in to access your resumes
          </p>
        </div>
        <Button
          variant="neutral"
          size="lg"
          href="/handler/signin"
          fullWidth
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
          iconAfter={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          }
        >
          Sign in
        </Button>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-surface text-muted">
                Secure authentication
              </span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="text-sm text-brand-primary hover:text-brand-primary-hover font-normal"
          >
            ← Back to home
          </Link>
        </div>

        <div className="bg-info-bg border border-info rounded-lg p-4 mt-6">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-info mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="text-sm text-foreground">
              <p className="font-bold mb-1">Secure Authentication</p>
              <p>We support multiple authentication methods for secure, passwordless access. Your credentials are never shared with us.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

