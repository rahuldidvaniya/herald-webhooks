import { api } from '@/lib/axios'
import type { HealthResponse } from '../types/health.types'

/**
 * Fetches the backend service health status from GET /api/health/.
 */
export async function getHealthStatus(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>('/api/health/')
  return response.data
}
