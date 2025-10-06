import SettingItem from './setting-item'
import { User } from 'lucide-react'

const AccountSettings = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <User className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Account
        </h2>
      </div>
      <div className="space-y-1">
        <SettingItem label="Username" value="YourUsername" />
        <SettingItem label="Email Address" value="you@example.com" />
        <SettingItem label="Password" value="••••••••" />
        <SettingItem label="Phone Number" value="Not set" />
      </div>
    </div>
  )
}

export default AccountSettings
