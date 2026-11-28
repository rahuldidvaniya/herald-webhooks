import { createBrowserRouter, RouterProvider } from 'react-router'
import { allRoutes } from './allRoutes'

const router = createBrowserRouter(allRoutes)

export function AppRouter() {
  return <RouterProvider router={router} />
}
