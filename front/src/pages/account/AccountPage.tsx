import { useEffect, useState, type FormEvent } from 'react';
import { BookOpen, LockKeyhole, UserRound } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import { userService } from '../../services/userService';
import { readingGoalService } from '../../services/readingGoalService';
import { PASSWORD_RULES } from '../../utils/authValidation';
import { PasswordRequirements } from '../../components/auth/PasswordRequirements';

const inputClassName =
  'w-full rounded-lg border border-burgundy/15 bg-warm-white px-4 py-3 text-sm text-dark-brown outline-none transition-colors focus:border-burgundy';

const labelClassName =
  'mb-2 block text-sm font-medium text-dark-brown';

const buttonClassName =
  'rounded-lg bg-burgundy px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy-light disabled:cursor-not-allowed disabled:opacity-50';

type Section = 'profile' | 'goal' | 'password';

export function AccountPage() {
  const { user } = useAuth();

  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  const [readingGoal, setReadingGoal] = useState<number | ''>('');
  const [isLoadingGoal, setIsLoadingGoal] = useState(true);

  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isSaving, setIsSaving] = useState<Section | null>(null);

  const [messages, setMessages] = useState<
    Partial<Record<Section, string>>
  >({});

  const [errors, setErrors] = useState<
    Partial<Record<Section, string>>
  >({});

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      if (!user) {
        setEmail('');
        setDisplayName('');
        setIsLoadingProfile(false);
        return;
      }

      setIsLoadingProfile(true);

      try {
        const profile = await userService.getCurrentUser();

        if (!cancelled) {
          setEmail(profile.email);
          setDisplayName(profile.displayName ?? '');
        }
      } catch (error) {
        if (!cancelled) {
          handleError('profile', error);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingProfile(false);
        }
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  useEffect(() => {
    let cancelled = false;

    async function loadReadingGoal() {
      if (!user) {
        setReadingGoal('');
        setIsLoadingGoal(false);
        return;
      }

      setIsLoadingGoal(true);
      setReadingGoal('');

      try {
        const goal = await readingGoalService.getByYear(currentYear);

        if (!cancelled) {
          setReadingGoal(goal?.targetBooks ?? '');
        }
      } catch (error) {
        if (!cancelled) {
          handleError('goal', error);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingGoal(false);
        }
      }
    }

    void loadReadingGoal();

    return () => {
      cancelled = true;
    };
  }, [user?.id, currentYear]);

  function clearFeedback(section: Section) {
    setMessages((previous) => ({
      ...previous,
      [section]: '',
    }));

    setErrors((previous) => ({
      ...previous,
      [section]: '',
    }));
  }

  function handleError(section: Section, error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An unexpected error occurred.';

    setErrors((previous) => ({
      ...previous,
      [section]: message,
    }));
  }

  async function handleUpdateDisplayName(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!displayName.trim()) {
      setErrors((previous) => ({
        ...previous,
        profile: 'Display name cannot be empty.',
      }));
      return;
    }

    clearFeedback('profile');
    setIsSaving('profile');

    try {
      const updatedUser = await userService.updateProfile({
        displayName: displayName.trim(),
      });

      setDisplayName(updatedUser.displayName);

      setMessages((previous) => ({
        ...previous,
        profile: 'Your display name has been updated.',
      }));
    } catch (error) {
      handleError('profile', error);
    } finally {
      setIsSaving(null);
    }
  }

  async function handleUpdateReadingGoal(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      typeof readingGoal !== 'number' ||
      !Number.isInteger(readingGoal) ||
      readingGoal < 1 ||
      readingGoal > 1000
    ) {
      setErrors((previous) => ({
        ...previous,
        goal: 'Please enter a goal between 1 and 1000 books.',
      }));
      return;
    }

    clearFeedback('goal');
    setIsSaving('goal');

    try {
      const updatedGoal = await readingGoalService.save({
        year: currentYear,
        targetBooks: readingGoal,
      });

      setReadingGoal(updatedGoal.targetBooks);

      setMessages((previous) => ({
        ...previous,
        goal: 'Your reading goal has been updated.',
      }));
    } catch (error) {
      handleError('goal', error);
    } finally {
      setIsSaving(null);
    }
  }

  async function handleUpdatePassword(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    clearFeedback('password');

    if (!currentPassword) {
      setErrors((previous) => ({
        ...previous,
        password: 'Please enter your current password.',
      }));
      return;
    }

    const failedRule = PASSWORD_RULES.find(
      (rule) => !rule.validate(password),
    );

    if (failedRule) {
      setErrors((previous) => ({
        ...previous,
        password: `Password requirement not met: ${failedRule.label}`,
      }));
      return;
    }

    if (password !== confirmPassword) {
      setErrors((previous) => ({
        ...previous,
        password: 'Passwords do not match.',
      }));
      return;
    }

    setIsSaving('password');

    try {
      await authService.changePassword({
        currentPassword,
        newPassword: password,
      });

      setCurrentPassword('');
      setPassword('');
      setConfirmPassword('');

      setMessages((previous) => ({
        ...previous,
        password: 'Your password has been updated successfully.',
      }));
    } catch (error) {
      handleError('password', error);
    } finally {
      setIsSaving(null);
    }
  }

  function renderFeedback(section: Section) {
    return (
      <>
        {errors[section] && (
          <p
            role="alert"
            className="mt-4 text-sm text-red-700"
          >
            {errors[section]}
          </p>
        )}

        {messages[section] && (
          <p
            role="status"
            className="mt-4 text-sm text-green-700"
          >
            {messages[section]}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-burgundy-light">
          Your personal space
        </p>

        <h2 className="font-serif text-4xl font-semibold text-burgundy">
          My Account
        </h2>

        <p className="mt-3 text-dark-brown/60">
          Manage your profile, reading goals, and account security.
        </p>
      </header>

      {/* Personal information */}
      <section className="rounded-xl border border-burgundy/10 bg-warm-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <UserRound size={22} className="text-burgundy" />

          <h3 className="font-serif text-2xl text-burgundy">
            Personal Information
          </h3>
        </div>

        <form
          onSubmit={handleUpdateDisplayName}
          className="space-y-5"
        >
          <div>
            <label htmlFor="email" className={labelClassName}>
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              disabled
              className={`${inputClassName} cursor-not-allowed opacity-60`}
            />

            <p className="mt-2 text-xs text-dark-brown/50">
              Your email address is used to sign in.
            </p>
          </div>

          <div>
            <label htmlFor="displayName" className={labelClassName}>
              Display Name
            </label>

            <input
              id="displayName"
              type="text"
              required
              minLength={3}
              value={displayName}
              disabled={isLoadingProfile}
              onChange={(event) =>
                setDisplayName(event.target.value)
              }
              className={inputClassName}
            />
          </div>

          <button
            type="submit"
            disabled={isSaving !== null || isLoadingProfile || !user}
            className={buttonClassName}
          >
            {isSaving === 'profile'
              ? 'Saving...'
              : 'Save Changes'}
          </button>

          {renderFeedback('profile')}
        </form>
      </section>

      {/* Reading objective */}
      <section className="rounded-xl border border-burgundy/10 bg-warm-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <BookOpen size={22} className="text-burgundy" />

          <h3 className="font-serif text-2xl text-burgundy">
            Reading Goal
          </h3>
        </div>

        <p className="mb-6 text-sm text-dark-brown/60">
          How many books would you like to read in {currentYear}?
        </p>

        <form
          onSubmit={handleUpdateReadingGoal}
          className="space-y-5"
        >
          <div>
            <label htmlFor="readingGoal" className={labelClassName}>
              Books per Year
            </label>

            <input
              id="readingGoal"
              type="number"
              min={1}
              max={1000}
              step={1}
              required
              value={readingGoal}
              disabled={isLoadingGoal}
              onChange={(event) =>
                setReadingGoal(
                  event.target.value === ''
                    ? ''
                    : Number(event.target.value),
                )
              }
              className={inputClassName}
            />

            {isLoadingGoal && (
              <p
                role="status"
                className="mt-2 text-xs text-dark-brown/50"
              >
                Loading your reading goal...
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={
              isSaving !== null ||
              isLoadingGoal ||
              !user
            }
            className={buttonClassName}
          >
            {isSaving === 'goal'
              ? 'Saving...'
              : 'Save Reading Goal'}
          </button>

          {renderFeedback('goal')}
        </form>
      </section>

      {/* Security */}
      <section className="rounded-xl border border-burgundy/10 bg-warm-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <LockKeyhole size={22} className="text-burgundy" />

          <h3 className="font-serif text-2xl text-burgundy">
            Security
          </h3>
        </div>

        <form
          onSubmit={handleUpdatePassword}
          className="space-y-5"
        >
          <div>
            <label htmlFor="currentPassword" className={labelClassName}>
              Current Password
            </label>

            <input
              id="currentPassword"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(event) =>
                setCurrentPassword(event.target.value)
              }
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="newPassword" className={labelClassName}>
              New Password
            </label>

            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={12}
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              className={inputClassName}
            />

            <div className="mt-3">
              <PasswordRequirements password={password} />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className={labelClassName}>
              Confirm New Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={12}
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              className={inputClassName}
            />
          </div>

          <button
            type="submit"
            disabled={isSaving !== null || !user}
            className={buttonClassName}
          >
            {isSaving === 'password'
              ? 'Updating...'
              : 'Change Password'}
          </button>

          {renderFeedback('password')}
        </form>
      </section>
    </div>
  );
}
