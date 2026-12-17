import { ArrowRight } from 'lucide-react';
import type { FormEvent } from 'react';
import { PasswordRequirements } from './PasswordRequirements';

export type AuthMode = 'login' | 'register';

export interface AuthFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface AuthFormProps {
  mode: AuthMode;
  values: AuthFormValues;
  onChange: (field: keyof AuthFormValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isSubmitting: boolean;
}

const inputClassName =
  'w-full rounded-lg border border-burgundy/20 bg-cream px-4 py-3 text-dark-brown outline-none transition-colors focus:border-burgundy';

const labelClassName =
  'mb-2 block text-sm font-medium text-dark-brown';

export function AuthForm({
  mode,
  values,
  onChange,
  onSubmit,
  isSubmitting,
}: AuthFormProps) {
  const isLogin = mode === 'login';

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {!isLogin && (
        <div>
          <label htmlFor="username" className={labelClassName}>
            Username
          </label>

          <input
            id="username"
            type="text"
            autoComplete="username"
            required
            minLength={3}
            value={values.username}
            onChange={(event) =>
              onChange('username', event.target.value)
            }
            placeholder="Your username"
            className={inputClassName}
          />
        </div>
      )}

      <div>
        <label htmlFor="email" className={labelClassName}>
          Email address
        </label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(event) =>
            onChange('email', event.target.value)
          }
          placeholder="you@example.com"
          className={inputClassName}
        />
      </div>

      <div>
        <label htmlFor="password" className={labelClassName}>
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
          value={values.password}
          onChange={(event) =>
            onChange('password', event.target.value)
          }
          placeholder="Enter your password"
          className={inputClassName}
        />

        {!isLogin && (
          <div id="password-requirements">
            <PasswordRequirements password={values.password} />
          </div>
        )}
      </div>

      {!isLogin && (
        <div>
          <label
            htmlFor="confirm-password"
            className={labelClassName}
          >
            Confirm password
          </label>

          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={values.confirmPassword}
            onChange={(event) =>
              onChange('confirmPassword', event.target.value)
            }
            placeholder="Confirm your password"
            className={inputClassName}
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
  );
}
