import { Link } from 'react-router';

import { routePaths } from '@/lib/routes';

function RegisterPage() {
  return (
    <div className="mt-4">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Register</h1>
      <p className="mt-4 leading-7 text-muted">
        Account creation will be implemented together with the real authentication flow.
      </p>
      <p className="mt-6 text-sm text-muted">
        Already have an account?{' '}
        <Link
          className="font-semibold text-primary-light hover:text-foreground"
          to={routePaths.login}
        >
          View login placeholder
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
