import { Link } from 'react-router';

import { routePaths } from '@/lib/routes';

function LoginPage() {
  return (
    <div className="mt-4">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Login</h1>
      <p className="mt-4 leading-7 text-muted">
        The login form and authentication flow will be implemented in a future milestone.
      </p>
      <p className="mt-6 text-sm text-muted">
        Need an account?{' '}
        <Link
          className="font-semibold text-primary-light hover:text-foreground"
          to={routePaths.register}
        >
          View register placeholder
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
