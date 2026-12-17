import axios from 'axios';

import { environment } from '@/app/config/env';

import { normalizeApiError } from './api-error';

export const apiClient = axios.create({
  baseURL: environment.apiBaseUrl,
  timeout: environment.apiTimeout,
  withCredentials: true,
});

apiClient.defaults.headers.common.Accept = 'application/json';

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);
