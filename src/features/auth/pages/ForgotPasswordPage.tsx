import { useState, type FormEvent } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { routePaths } from '@/lib/routes';

import AuthPageHeader from '../components/AuthPageHeader';
import AuthStatusMessage, { type AuthStatus } from '../components/AuthStatusMessage';
import { mockRequestPasswordReset } from '../data/mockAuth';
import { validateEmail } from '../utils/validation';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string>();
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const nextEmailError = validateEmail(email);
    if (nextEmailError) {
      setEmailError(nextEmailError);
      return;
    }

    setEmailError(undefined);
    setIsLoading(true);

    try {
      await mockRequestPasswordReset();
      setStatus({
        message: `If an account exists for ${email.trim()}, a reset link has been sent.`,
        tone: 'success',
      });
    } catch {
      setStatus({ message: 'Unable to send the reset link. Please try again.', tone: 'error' });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <AuthPageHeader
        description="Enter your email and we'll send you a link to reset your password."
        title="Forgot Password"
      />

      <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
        {status ? <AuthStatusMessage status={status} /> : null}
        <Input
          autoComplete="email"
          disabled={isLoading}
          error={emailError}
          label="Email"
          leadingIcon={<Mail className="size-4" />}
          onChange={(event) => {
            setEmail(event.target.value);
            setEmailError(undefined);
          }}
          placeholder="Enter your email"
          type="email"
          value={email}
        />
        <Button className="w-full" isLoading={isLoading} size="lg" type="submit">
          Send Reset Link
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

export default ForgotPasswordPage;
