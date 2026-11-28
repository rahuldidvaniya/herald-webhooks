import { useQuery } from '@tanstack/react-query'
import type { ApiError } from '@/lib/axios'
import { getHealthStatus } from './healthApi'
import type { HealthResponse } from '../types/health.types'

export const healthQueryKeys = {
  all: ['health'] as const,
  status: () => [...healthQueryKeys.all, 'status'] as const,
}

/**
 * Queries the backend API health endpoint and exposes server state to UI components.
 */
export function useHealthStatusQuery() {
  return useQuery<HealthResponse, ApiError>({
    queryKey: healthQueryKeys.status(),
    queryFn: getHealthStatus,
  })
}
