import axios, { AxiosError } from 'axios'
import { env } from '@/config/env'

/**
 * Normalized HTTP/network error thrown by the shared Axios client.
 *
 * Isolates Axios-specific error shapes from features and UI components.
 */
export class ApiError extends Error {
  readonly status: number | null
  readonly code: string | undefined

  constructor(message: string, status: number | null = null, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

interface DrfErrorBody {
  detail?: unknown
  message?: unknown
}

function extractErrorMessage(error: AxiosError<DrfErrorBody>): string {
  const data = error.response?.data

  if (data && typeof data === 'object') {
    if (typeof data.detail === 'string' && data.detail.trim()) {
      return data.detail
    }
    if (typeof data.message === 'string' && data.message.trim()) {
      return data.message
    }
  }

  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. Please check that the API server is responding.'
  }

  if (!error.response) {
    return 'Unable to reach the server. Check that the backend is running.'
  }

  return error.message || `Request failed with status ${error.response.status}`
}

/**
 * Shared Axios instance for all Herald API requests.
 *
 * Centralizes base URL, timeout, default headers, and error normalization.
 */
export const api = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError<DrfErrorBody>(error)) {
      return Promise.reject(
        new ApiError(
          extractErrorMessage(error),
          error.response?.status ?? null,
          error.code,
        ),
      )
    }

    if (error instanceof Error) {
      return Promise.reject(new ApiError(error.message))
    }

    return Promise.reject(new ApiError('An unexpected error occurred.'))
  },
)

export default api
