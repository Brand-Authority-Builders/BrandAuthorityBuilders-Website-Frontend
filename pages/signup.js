import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';
import { apiClient } from '@/lib/api';
import { authUtils } from '@/lib/auth';

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  useEffect(() => {
    if (authUtils.isLoggedIn()) {
      router.replace('/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.signup(email, password);
      if (response.success && response.data) {
        if (!response.data.session) {
          // Email confirmation required — session is null until user confirms.
          // Show success screen instead of crashing on session.access_token.
          setCheckEmail(true);
          return;
        }
        authUtils.setAccessToken(response.data.session.access_token);
        authUtils.setRefreshToken(response.data.session.refresh_token);
        authUtils.setUser(response.data.user);
        router.push('/dashboard');
      } else {
        setError(response.message || 'Sign up failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sign Up — Brand Authority Builders</title>
        <meta name="description" content="Create your Brand Authority Builders account." />
      </Head>

      <div className="min-h-screen bg-[var(--mist)] flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto px-4">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/images/brand-logo.png"
                alt="Brand Authority Builders"
                className="h-14 w-auto object-contain"
              />
            </Link>
          </div>

          {checkEmail ? (
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-xl font-bold text-[var(--charcoal)]">Account Created!</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account, then sign in.
              </p>
              <Link href="/login" className="inline-block w-full bg-[var(--brand-red)] text-white font-semibold py-3 px-4 rounded-xl text-center hover:bg-[var(--brand-red-dark)] transition-all shadow-md">
                Go to Sign In
              </Link>
            </div>
          ) : (

          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-[var(--charcoal)]">Create an account</h1>
              <p className="text-sm text-gray-500 mt-1">Join Brand Authority Builders today.</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[var(--brand-red)] focus:border-transparent transition-all"
                  placeholder="you@example.com"
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[var(--brand-red)] focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[var(--brand-red)] focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)] text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{' '}
              <Link href="/login" className="text-[var(--brand-red)] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          )}

          <p className="text-center text-xs text-gray-400 mt-6">
            <Link href="/" className="hover:underline">
              &larr; Back to home
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
