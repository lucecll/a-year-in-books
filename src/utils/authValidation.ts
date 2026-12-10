interface RegistrationData {
  username: string;
  password: string;
  confirmPassword: string;
}

export function validateRegistration({
  username,
  password,
  confirmPassword,
}: RegistrationData): string | null {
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
