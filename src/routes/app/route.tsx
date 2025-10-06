import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import DesktopSidebar from './-components/desktop-sidebar'
import MobileSidebar from './-components/mobile-sidebar'
import NotificationPanel from './-components/notification-panel'
import TopHeader from './-components/top-header'

export const Route = createFileRoute('/app')({
  component: AppLayout,
  beforeLoad: async ({ context: { auth }}) => {
    if (!auth.user) {
      throw redirect({ to: '/auth/sign-in' })
    }
  },
})

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Sidebar - Desktop */}
      <DesktopSidebar />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && <MobileSidebar setSidebarOpen={setSidebarOpen} />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <TopHeader setNotificationsOpen={setNotificationsOpen} setSidebarOpen={setSidebarOpen} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-background">
          <Outlet />
        </main>
      </div>

      {/* Notifications Slide-in Panel */}
      {notificationsOpen && <NotificationPanel setNotificationsOpen={setNotificationsOpen} />}
    </div>
  )
}