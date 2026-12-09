import { useState, type FormEvent } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';

type AuthMode = 'login' | 'register';

export function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isLoading: isAuthLoading } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const isLogin = mode === 'login';

  const requestedPath =
    (location.state as { from?: string } | null)?.from;

  const redirectTo =
    requestedPath?.startsWith('/') &&
    !requestedPath.startsWith('//') &&
    !requestedPath.startsWith('/auth')
      ? requestedPath
      : '/';

  function toggleMode() {
    setMode(isLogin ? 'register' : 'login');

    setUsername('');
    setPassword('');
    setConfirmPassword('');

    setError(null);
    setSuccess(null);
  }

  function validateRegistration(): string | null {
    if (username.trim().length < 3) {
      return 'Username must contain at least 3 characters.';
    }

    if (password.length < 8) {
      return 'Password must contain at least 8 characters.';
    }

    if (password !== confirmPassword) {
      return 'Passwords do not match.';
    }

    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setError(null);
    setSuccess(null);

    if (!isLogin) {
      const validationError = validateRegistration();

      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          throw error;
        }

        navigate(redirectTo, { replace: true });
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: username.trim(),
            },
          },
        });

        if (error) {
          throw error;
        }

        if (data.session) {
          navigate(redirectTo, { replace: true });
        } else {
          setSuccess(
            'Your account has been created. Please check your email to confirm your registration.',
          );
        }
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="text-dark-brown/60">
          Checking your session...
        </p>
      </div>
    );
  }

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-burgundy text-cream">
            <BookOpen size={30} strokeWidth={1.5} />
          </div>

          <h1 className="font-serif text-4xl font-semibold text-burgundy">
            A Year in Books
          </h1>

          <p className="mt-3 text-dark-brown/60">
            Your personal reading journal.
          </p>
        </div>

        <div className="rounded-2xl border border-burgundy/10 bg-warm-white p-8 shadow-sm">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-semibold text-burgundy">
              {isLogin ? 'Welcome back' : 'Begin your story'}
            </h2>

            <p className="mt-2 text-sm text-dark-brown/60">
              {isLogin
                ? 'Sign in to continue your reading journey.'
                : 'Create an account to start your personal library.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
            >
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-medium text-dark-brown"
                >
                  Username
                </label>

                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  required
                  minLength={3}
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Your username"
                  className="w-full rounded-lg border border-burgundy/20 bg-cream px-4 py-3 text-dark-brown outline-none transition-colors focus:border-burgundy"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-dark-brown"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-burgundy/20 bg-cream px-4 py-3 text-dark-brown outline-none transition-colors focus:border-burgundy"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-dark-brown"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                autoComplete={
                  isLogin ? 'current-password' : 'new-password'
                }
                required
                minLength={isLogin ? undefined : 8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-burgundy/20 bg-cream px-4 py-3 text-dark-brown outline-none transition-colors focus:border-burgundy"
              />
            </div>

            {!isLogin && (
              <div>
                <label
                  htmlFor="confirm-password"
                  className="mb-2 block text-sm font-medium text-dark-brown"
                >
                  Confirm password
                </label>

                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Confirm your password"
                  className="w-full rounded-lg border border-burgundy/20 bg-cream px-4 py-3 text-dark-brown outline-none transition-colors focus:border-burgundy"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-burgundy px-5 py-3 font-medium text-cream transition-colors hover:bg-burgundy-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting
                ? 'Please wait...'
                : isLogin
                  ? 'Sign In'
                  : 'Create Account'}

              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-8 border-t border-burgundy/10 pt-6 text-center">
            <p className="text-sm text-dark-brown/60">
              {isLogin
                ? "Don't have an account?"
                : 'Already have an account?'}
            </p>

            <button
              type="button"
              onClick={toggleMode}
              className="mt-2 text-sm font-semibold text-burgundy hover:underline"
            >
              {isLogin ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>
        </div>

        <p className="mt-8 text-center font-serif text-lg italic text-burgundy/60">
          Every book tells a story. This is yours.
        </p>
      </div>
    </main>
  );
}
