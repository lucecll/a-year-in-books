import { useState, type FormEvent } from 'react';
import { BookOpen } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { signIn, signUp } from '../../services/authService';
import { validateRegistration } from '../../utils/authValidation';
import {
  AuthForm,
  type AuthFormValues,
  type AuthMode,
} from '../../components/auth/AuthForm';

export function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isLoading: isAuthLoading } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');

  const [values, setValues] = useState<AuthFormValues>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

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

  function handleChange(
    field: keyof AuthFormValues,
    value: string,
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  }


  function toggleMode() {
    setMode(isLogin ? 'register' : 'login');

    setValues((previous) => ({
      ...previous,
      username: '',
      password: '',
      confirmPassword: '',
    }));

    setError(null);
    setSuccess(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setError(null);
    setSuccess(null);

    if (!isLogin) {
      const validationError = validateRegistration(values);

      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      if (isLogin) {
        await signIn(values.email, values.password);

        navigate(redirectTo, { replace: true });
      } else {
        const { session } = await signUp(
          values.username,
          values.email,
          values.password,
        );

        if (session) {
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

          <AuthForm
            mode={mode}
            values={values}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />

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
