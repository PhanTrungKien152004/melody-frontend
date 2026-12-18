import { useState, type FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import Button from '@/components/ui/Button';
import { routePaths } from '@/lib/routes';

import AuthPageHeader from '../components/AuthPageHeader';
import AuthStatusMessage, { type AuthStatus } from '../components/AuthStatusMessage';
import PasswordInput from '../components/PasswordInput';
import { mockResetPassword } from '../data/mockAuth';
import {
  type FieldErrors,
  validatePassword,
  validatePasswordConfirmation,
} from '../utils/validation';

type ResetPasswordField = 'password' | 'confirmPassword';

function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors<ResetPasswordField>>({});
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const nextErrors: FieldErrors<ResetPasswordField> = {
      confirmPassword: validatePasswordConfirmation(password, confirmPassword),
      password: validatePassword(password, 'New password'),
    };

    if (nextErrors.password || nextErrors.confirmPassword) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await mockResetPassword();
      setStatus({
        message: 'Your password has been reset. You can now sign in with the new password.',
        tone: 'success',
      });
      setPassword('');
      setConfirmPassword('');
    } catch {
      setStatus({ message: 'Unable to reset your password. Please try again.', tone: 'error' });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <AuthPageHeader description="Enter your new password below." title="Reset Password" />

      <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
        {status ? <AuthStatusMessage status={status} /> : null}
        <PasswordInput
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.password}
          label="New Password"
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
          placeholder="Enter new password"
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
          placeholder="Confirm new password"
          value={confirmPassword}
        />
        <Button className="w-full" isLoading={isLoading} size="lg" type="submit">
          Reset Password
        </Button>
      </form>

      <Link
        className="mx-auto mt-6 flex min-h-11 w-fit items-center gap-2 px-3 text-sm font-semibold text-primary-light hover:text-foreground"
        to={routePaths.login}
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to Sign In
      </Link>
    </div>
  );
}

export default ResetPasswordPage;
