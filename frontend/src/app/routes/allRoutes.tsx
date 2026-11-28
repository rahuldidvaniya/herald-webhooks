import { Navigate, type RouteObject } from 'react-router'
import { healthRoutes } from '@/features/health/routes/route-config'

export const allRoutes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/health" replace />,
  },
  ...healthRoutes,
  {
    path: '*',
    element: (
      <main style={{ padding: '48px 20px' }}>
        <h1>Page not found</h1>
        <p>The requested route does not exist.</p>
      </main>
    ),
  },
]
