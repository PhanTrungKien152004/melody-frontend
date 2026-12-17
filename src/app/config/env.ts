export interface EnvironmentConfig {
  readonly apiBaseUrl: string;
  readonly apiTimeout: number;
}

export interface EnvironmentSource {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_API_TIMEOUT?: string;
}

const DEFAULT_API_TIMEOUT = 15_000;

function parseApiBaseUrl(value: string | undefined) {
  const apiBaseUrl = value?.trim();

  if (!apiBaseUrl) {
    throw new Error('VITE_API_BASE_URL is required.');
  }

  if (apiBaseUrl.startsWith('//')) {
    throw new Error('VITE_API_BASE_URL must not be a protocol-relative URL.');
  }

  if (apiBaseUrl.startsWith('/')) {
    return apiBaseUrl;
  }

  if (!/^https?:\/\//i.test(apiBaseUrl)) {
    throw new Error('VITE_API_BASE_URL must be a same-origin path or a valid HTTP(S) URL.');
  }

  try {
    const url = new URL(apiBaseUrl);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error();
    }
  } catch {
    throw new Error('VITE_API_BASE_URL must be a same-origin path or a valid HTTP(S) URL.');
  }

  return apiBaseUrl;
}

function parseApiTimeout(value: string | undefined) {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_API_TIMEOUT;
  }

  const timeout = Number(value);

  if (!Number.isFinite(timeout) || timeout <= 0) {
    throw new Error('VITE_API_TIMEOUT must be a finite number greater than 0.');
  }

  return timeout;
}

export function parseEnvironment(source: EnvironmentSource): EnvironmentConfig {
  return {
    apiBaseUrl: parseApiBaseUrl(source.VITE_API_BASE_URL),
    apiTimeout: parseApiTimeout(source.VITE_API_TIMEOUT),
  };
}

export const environment = parseEnvironment(import.meta.env);
