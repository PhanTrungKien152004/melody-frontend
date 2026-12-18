import { CircleAlert, CircleCheck } from 'lucide-react';

import { cn } from '@/utils/cn';

export interface AuthStatus {
  readonly tone: 'error' | 'success';
  readonly message: string;
}

interface AuthStatusMessageProps {
  readonly status: AuthStatus;
}

function AuthStatusMessage({ status }: AuthStatusMessageProps) {
  const Icon = status.tone === 'success' ? CircleCheck : CircleAlert;

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-5',
        status.tone === 'success'
          ? 'border-success/35 bg-success/10 text-success'
          : 'border-danger/35 bg-danger/10 text-danger',
      )}
      role={status.tone === 'error' ? 'alert' : 'status'}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>{status.message}</p>
    </div>
  );
}

export default AuthStatusMessage;
