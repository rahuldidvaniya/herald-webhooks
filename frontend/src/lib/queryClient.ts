import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/lib/axios'

function shouldRetryQuery(failureCount: number, error: Error): boolean {
  // Never retry 4xx client errors (bad input, auth, not found); they won't fix themselves.
  if (error instanceof ApiError && error.status !== null && error.status < 500) {
    return false
  }

  return failureCount < 1
}

/**
 * Global TanStack Query client for server-state caching and request lifecycle defaults.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: shouldRetryQuery,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
})
