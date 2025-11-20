'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function RequestAccessPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
  });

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-blue-100/50">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-sky-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-sky-200/25 to-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-35"></div>
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-8 text-blue-600 hover:text-blue-700 transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Request Alpha Access
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Join the Resume256 alpha program and be among the first to experience privacy-first resume building.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 sm:p-12 border border-slate-200">
          {formState === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Check Your Email!</h2>
              <p className="text-slate-600 mb-8">
                We&apos;ve sent a verification link to <strong>{formData.email}</strong>.
                Please click the link to verify your email address.
              </p>
              <p className="text-sm text-slate-500">
                Didn&apos;t receive the email? Check your spam folder or try again in a few minutes.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-slate-900"
                  placeholder="john@example.com"
                  disabled={formState === 'submitting'}
                />
              </div>

              {/* Error Message */}
              {formState === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{errorMessage}</p>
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
  );
}

