import { useState, type FormEvent } from 'react';
import { Mail, UserRound } from 'lucide-react';
import { Link } from 'react-router';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { routePaths } from '@/lib/routes';

import AuthPageHeader from '../components/AuthPageHeader';
import AuthStatusMessage, { type AuthStatus } from '../components/AuthStatusMessage';
import PasswordInput from '../components/PasswordInput';
import { mockCreateAccount } from '../data/mockAuth';
import {
  type FieldErrors,
  validateDisplayName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
} from '../utils/validation';

type RegisterField = 'displayName' | 'email' | 'password' | 'confirmPassword';

function RegisterPage() {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors<RegisterField>>({});
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const nextErrors: FieldErrors<RegisterField> = {
      confirmPassword: validatePasswordConfirmation(password, confirmPassword),
      displayName: validateDisplayName(displayName),
      email: validateEmail(email),
      password: validatePassword(password),
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await mockCreateAccount(email);
      setStatus({
        message: `Account created for ${displayName.trim()}. You can now sign in.`,
        tone: 'success',
      });
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Unable to create your account.',
        tone: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <AuthPageHeader
        description="Join Melody and explore a world of music."
        title="Create Account"
      />

      <form className="mt-7 space-y-4" noValidate onSubmit={handleSubmit}>
        {status ? <AuthStatusMessage status={status} /> : null}
        <Input
          autoComplete="name"
          disabled={isLoading}
          error={errors.displayName}
          label="Display Name"
          leadingIcon={<UserRound className="size-4" />}
          onChange={(event) => {
            setDisplayName(event.target.value);
            setErrors((current) => ({ ...current, displayName: undefined }));
          }}
          placeholder="Enter your display name"
          value={displayName}
        />
        <Input
          autoComplete="email"
          disabled={isLoading}
          error={errors.email}
          label="Email"
          leadingIcon={<Mail className="size-4" />}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
          placeholder="Enter your email"
          type="email"
          value={email}
        />
        <PasswordInput
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.password}
          label="Password"
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
          placeholder="Create a password"
          value={password}
        />
        <PasswordInput
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.confirmPassword}
          label="Confirm Password"
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setErrors((current) => ({ ...current, confirmPassword: undefined }));
          }}
          placeholder="Confirm your password"
          value={confirmPassword}
        />

        <Button className="mt-2 w-full" isLoading={isLoading} size="lg" type="submit">
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link
          className="font-semibold text-primary-light hover:text-foreground"
          to={routePaths.login}
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
