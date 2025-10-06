import { createFileRoute, Outlet, Link, redirect } from '@tanstack/react-router'
import { api } from '@convex/_generated/api'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/auth')({
  component: AuthLayout,
  beforeLoad: async ({ context: { convex }}) => {
    const user = await convex.query(api.users.me)
    if (user) {
      throw redirect({ to: '/app' })
    }
  },
})

function AuthLayout() {
  return (
    <div className="min-h-screen bg-background flex justify-center">
      {/* Right Side - Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Mobile Back Button */}
        <div className="lg:hidden p-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back</span>
          </Link>
        </div>

        {/* Auth Form Container */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}