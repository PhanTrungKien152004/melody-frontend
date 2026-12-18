import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { routePaths } from '@/lib/routes';

import AuthPageHeader from '../components/AuthPageHeader';
import AuthStatusMessage, { type AuthStatus } from '../components/AuthStatusMessage';
import PasswordInput from '../components/PasswordInput';
import { mockAuthAccount, mockSignIn } from '../data/mockAuth';
import { type FieldErrors, validateEmail, validatePassword } from '../utils/validation';

type LoginField = 'email' | 'password';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<FieldErrors<LoginField>>({});
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function useDemoAccount() {
    setEmail(mockAuthAccount.email);
    setPassword(mockAuthAccount.password);
    setErrors({});
    setStatus(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const nextErrors: FieldErrors<LoginField> = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    if (nextErrors.email || nextErrors.password) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const user = await mockSignIn(email, password);
      setStatus({
        message: `Welcome back, ${user.displayName}. Your demo sign-in was successful.`,
        tone: 'success',
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Unable to sign in. Please try again.',
        tone: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <AuthPageHeader description="Welcome back to Melody." title="Sign In" />

      <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
        {status ? <AuthStatusMessage status={status} /> : null}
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
          autoComplete="current-password"
          disabled={isLoading}
          error={errors.password}
          label="Password"
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
          placeholder="Enter your password"
          value={password}
        />

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-muted">
            <input
              checked={rememberMe}
              className="size-4 rounded border-border accent-primary"
              disabled={isLoading}
              onChange={(event) => setRememberMe(event.target.checked)}
              type="checkbox"
            />
            Remember me
          </label>
          <Link
            className="font-semibold text-primary-light hover:text-foreground"
            to={routePaths.forgotPassword}
          >
            Forgot password?
          </Link>
        </div>

        <Button className="w-full" isLoading={isLoading} size="lg" type="submit">
          Sign In
        </Button>
      </form>

      <div className="mt-5 rounded-lg border border-border bg-surface/65 p-3 text-xs leading-5 text-muted">
        <p>
          Demo: <span className="text-foreground">{mockAuthAccount.email}</span> /{' '}
          <span className="text-foreground">{mockAuthAccount.password}</span>
        </p>
        <button
          className="mt-1 font-semibold text-primary-light hover:text-foreground"
          onClick={useDemoAccount}
          type="button"
        >
          Use demo account
        </button>
      </div>

      {status?.tone === 'success' ? (
        <Link
          className="mt-5 block text-center text-sm font-semibold text-primary-light hover:text-foreground"
          to={routePaths.home}
        >
          Continue to Melody
        </Link>
      ) : null}

      <p className="mt-6 text-center text-sm text-muted">
        Need an account?{' '}
        <Link
          className="font-semibold text-primary-light hover:text-foreground"
          to={routePaths.register}
        >
          Create account
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
