interface RegistrationData {
  username: string;
  password: string;
  confirmPassword: string;
}

export const PASSWORD_RULES = [
  {
    label: 'At least 12 characters',
    validate: (password: string) => password.length >= 12,
  },
  {
    label: 'One uppercase letter',
    validate: (password: string) => /[A-Z]/.test(password),
  },
  {
    label: 'One lowercase letter',
    validate: (password: string) => /[a-z]/.test(password),
  },
  {
    label: 'One number',
    validate: (password: string) => /\d/.test(password),
  },
  {
    label: 'One special character',
    validate: (password: string) =>
      /[^A-Za-z0-9]/.test(password),
  },
];

export function validateRegistration({
  username,
  password,
  confirmPassword,
}: RegistrationData): string | null {
  if (username.trim().length < 3) {
    return 'Username must contain at least 3 characters.';
  }

  const failedRule = PASSWORD_RULES.find(
    (rule) => !rule.validate(password),
  );

  if (failedRule) {
    return `Password must contain ${failedRule.label.toLowerCase()}.`;
  }

  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }

  return null;
}
