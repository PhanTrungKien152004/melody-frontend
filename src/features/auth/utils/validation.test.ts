import { describe, expect, it } from 'vitest';

import {
  validateDisplayName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
} from './validation';

describe('auth validation', () => {
  it('normalizes surrounding email whitespace', () => {
    expect(validateEmail('  listener@melody.app  ')).toBeUndefined();
  });

  it('rejects missing and malformed emails', () => {
    expect(validateEmail('')).toBe('Email is required.');
    expect(validateEmail('listener@')).toBe('Enter a valid email address.');
  });

  it('enforces password length and character groups', () => {
    expect(validatePassword('Short1')).toBe('Password must be at least 8 characters.');
    expect(validatePassword('lowercase1')).toBe(
      'Password must include uppercase, lowercase, and a number.',
    );
    expect(validatePassword('Melody123')).toBeUndefined();
  });

  it('validates display-name boundaries after trimming', () => {
    expect(validateDisplayName(' A ')).toBe('Display name must be at least 2 characters.');
    expect(validateDisplayName(` ${'a'.repeat(51)} `)).toBe(
      'Display name must be 50 characters or fewer.',
    );
    expect(validateDisplayName(' Maya Chen ')).toBeUndefined();
  });

  it('requires an exact password confirmation', () => {
    expect(validatePasswordConfirmation('Melody123', '')).toBe('Confirm your password.');
    expect(validatePasswordConfirmation('Melody123', 'Melody124')).toBe('Passwords do not match.');
    expect(validatePasswordConfirmation('Melody123', 'Melody123')).toBeUndefined();
  });
});
