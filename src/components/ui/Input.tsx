import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly label: string;
  readonly hideLabel?: boolean;
  readonly error?: string;
  readonly leadingIcon?: ReactNode;
  readonly trailingElement?: ReactNode;
  readonly containerClassName?: string;
}

function Input({
  className,
  containerClassName,
  error,
  hideLabel = false,
  id,
  label,
  leadingIcon,
  trailingElement,
  type = 'text',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn('w-full', containerClassName)}>
      <label
        className={cn('mb-2 block text-sm font-medium text-foreground', hideLabel && 'sr-only')}
        htmlFor={inputId}
      >
        {label}
      </label>
      <div className="relative">
        {leadingIcon ? (
          <span className="pointer-events-none absolute top-1/2 left-4 flex -translate-y-1/2 text-muted">
            {leadingIcon}
          </span>
        ) : null}
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          className={cn(
            'min-h-12 w-full rounded-lg border border-border bg-surface px-4 text-sm text-foreground transition-colors placeholder:text-muted focus:border-primary-light focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            leadingIcon && 'pl-11',
            trailingElement && 'pr-12',
            type === 'search' && 'rounded-full bg-surface-elevated',
            error && 'border-danger focus:border-danger',
            className,
          )}
          id={inputId}
          type={type}
          {...props}
        />
        {trailingElement ? (
          <span className="absolute top-1/2 right-3 flex -translate-y-1/2 text-muted">
            {trailingElement}
          </span>
        ) : null}
      </div>
      {error ? (
        <p className="mt-2 text-sm text-danger" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
