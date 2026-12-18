export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string) {
  const email = value.trim();

  if (!email) return 'Email is required.';
  if (!emailPattern.test(email)) return 'Enter a valid email address.';

  return undefined;
}

export function validatePassword(value: string, label = 'Password') {
  if (!value) return `${label} is required.`;
  if (value.length < 8) return `${label} must be at least 8 characters.`;
  if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value)) {
    return `${label} must include uppercase, lowercase, and a number.`;
  }

  return undefined;
}

export function validateDisplayName(value: string) {
  const displayName = value.trim();

  if (!displayName) return 'Display name is required.';
  if (displayName.length < 2) return 'Display name must be at least 2 characters.';
  if (displayName.length > 50) return 'Display name must be 50 characters or fewer.';

  return undefined;
}

export function validatePasswordConfirmation(password: string, confirmation: string) {
  if (!confirmation) return 'Confirm your password.';
  if (password !== confirmation) return 'Passwords do not match.';

  return undefined;
}
