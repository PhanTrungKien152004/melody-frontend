import axios from 'axios';

import type { ApiErrorPayload } from '@/types/api.types';

export type ApiErrorKind = 'http' | 'network' | 'timeout' | 'cancelled' | 'unknown';

interface ApiErrorOptions {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code: string;
  readonly message: string;
  readonly details?: unknown;
  readonly requestId?: string;
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code: string;
  readonly details?: unknown;
  readonly requestId?: string;

  constructor(options: ApiErrorOptions) {
    super(options.message);
    this.name = 'ApiError';
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code;
    this.details = options.details;
    this.requestId = options.requestId;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseApiErrorPayload(value: unknown): ApiErrorPayload['error'] | null {
  if (!isRecord(value) || !isRecord(value.error)) {
    return null;
  }

  const { code, message, details, requestId } = value.error;

  if (typeof code !== 'string' || typeof message !== 'string') {
    return null;
  }

  if (requestId !== undefined && typeof requestId !== 'string') {
    return null;
  }

  return { code, message, details, requestId };
}

function createCancelledError() {
  return new ApiError({
    kind: 'cancelled',
    code: 'REQUEST_CANCELLED',
    message: 'The request was cancelled.',
  });
}

function createTimeoutError() {
  return new ApiError({
    kind: 'timeout',
    code: 'REQUEST_TIMEOUT',
    message: 'The request timed out. Please try again.',
  });
}

function createNetworkError() {
  return new ApiError({
    kind: 'network',
    code: 'NETWORK_ERROR',
    message: 'Unable to reach the server. Check your connection and try again.',
  });
}

function createUnknownError() {
  return new ApiError({
    kind: 'unknown',
    code: 'UNKNOWN_ERROR',
    message: 'An unexpected error occurred.',
  });
}

const NETWORK_ERROR_CODES = new Set([
  'ERR_NETWORK',
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EAI_AGAIN',
]);

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return createCancelledError();
  }

  if (!axios.isAxiosError(error)) {
    return createUnknownError();
  }

  if (error.code === 'ERR_CANCELED') {
    return createCancelledError();
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return createTimeoutError();
  }

  if (error.response) {
    const status = error.response.status;
    const payload = parseApiErrorPayload(error.response.data);

    return new ApiError({
      kind: 'http',
      status,
      code: payload?.code ?? `HTTP_${status}`,
      message: payload?.message ?? `Request failed with status ${status}.`,
      details: payload?.details,
      requestId: payload?.requestId,
    });
  }

  if (error.code && NETWORK_ERROR_CODES.has(error.code)) {
    return createNetworkError();
  }

  return createUnknownError();
}
