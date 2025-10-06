import { createFileRoute } from '@tanstack/react-router'
import { Settings } from 'lucide-react'
import SubscriptionSection from './-components/subscription-section'
import AccountSettings from './-components/account-settings'
import NotificationsSection from './-components/notifications-section'
import PrivacySection from './-components/privacy-section'
import AppearanceSection from './-components/appearance-section'
import GamePreferencesSection from './-components/game-preferences-section'
import SupportSection from './-components/support-section'
import DangerZone from './-components/danger-zone'

export const Route = createFileRoute('/app/settings/')({
  component: SettingsPage,
})

function SettingsPage() {
  return (
    <div className="p-5 sm:p-4 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="p-2 rounded-lg bg-muted-foreground/10">
            <Settings className="h-6 w-6 text-muted-foreground" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Settings</h1>
        </div>
        <p className="text-sm lg:text-base text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Subscription & Premium */}
        <SubscriptionSection />

        {/* Account Settings */}
        <AccountSettings />

        {/* Notifications */}
        <NotificationsSection />

        {/* Privacy & Security */}
        <PrivacySection />

        {/* Appearance */}
        <AppearanceSection />

        {/* Game Preferences */}
        <GamePreferencesSection />

        {/* Support & About */}
        <SupportSection />

        {/* Danger Zone */}
        <DangerZone />
      </div>
    </div>
  )
}
