import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'

import * as ConvexTanStackQueryProvider from './integrations/convex-tanstack-query/provider.tsx'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

import './styles.css'
import reportWebVitals from './reportWebVitals.ts'
import { AuthProvider } from './providers/auth-provider.tsx'
import { useAuth } from './providers/auth-provider.tsx'
import SplashScreen from './components/splash-screen.tsx'
import { useConvexAuth } from 'convex/react'
// Create a new router instance

const ConvexTanStackQueryProviderContext =
  ConvexTanStackQueryProvider.getContext()
const router = createRouter({
  routeTree,
  context: {
    ...ConvexTanStackQueryProviderContext,
    auth: undefined!,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => {
  const auth = useAuth()

  if (auth.loading) {
    return <SplashScreen />
  }
  return (
    <RouterProvider
      router={router}
      context={{ ...ConvexTanStackQueryProviderContext, auth }}
    />
  )
}

// Render the app
const rootElement = document.getElementById('app')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <ConvexTanStackQueryProvider.default
        {...ConvexTanStackQueryProviderContext}
      >
        <AuthProvider>
          <App />
        </AuthProvider>
      </ConvexTanStackQueryProvider.default>
    </StrictMode>,
  )
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
