import { describe, expect, it } from 'vitest';

import { ApiError } from './api-error';
import { getQueryRetryDelay, shouldRetryQuery } from './query-config';

describe('query retry policy', () => {
  it.each(['network', 'timeout'] as const)('retries transient %s errors', (kind) => {
    const error = new ApiError({ code: 'TRANSIENT', kind, message: 'Temporary failure' });

    expect(shouldRetryQuery(0, error)).toBe(true);
  });

  it.each([500, 502, 503, 504])('retries HTTP %i errors', (status) => {
    const error = new ApiError({ code: 'SERVER_ERROR', kind: 'http', message: 'Failure', status });

    expect(shouldRetryQuery(0, error)).toBe(true);
  });

  it('does not retry client, cancellation, or exhausted failures', () => {
    const clientError = new ApiError({
      code: 'BAD_REQUEST',
      kind: 'http',
      message: 'Bad request',
      status: 400,
    });
    const networkError = new ApiError({ code: 'NETWORK', kind: 'network', message: 'Offline' });

    expect(shouldRetryQuery(0, clientError)).toBe(false);
    expect(shouldRetryQuery(2, networkError)).toBe(false);
  });

  it('uses bounded exponential backoff', () => {
    expect(getQueryRetryDelay(0)).toBe(1_000);
    expect(getQueryRetryDelay(3)).toBe(8_000);
    expect(getQueryRetryDelay(20)).toBe(30_000);
  });
});
