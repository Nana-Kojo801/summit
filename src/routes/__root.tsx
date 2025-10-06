import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { ConvexReactClient } from 'convex/react'

import type { QueryClient } from '@tanstack/react-query'
import type { AuthContextType } from '@/providers/auth-provider'

interface MyRouterContext {
  queryClient: QueryClient
  convex: ConvexReactClient
  auth: AuthContextType
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <>
      <Outlet />
    </>
  ),
})
