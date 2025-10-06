import ToggleSetting from './toggle-setting'
import { ChevronRight, Lock } from 'lucide-react'

const PrivacySection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-chart-1/10">
          <Lock className="h-5 w-5 text-chart-1" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Privacy & Security
        </h2>
      </div>
      <div className="space-y-4">
        <ToggleSetting
          label="Public Profile"
          description="Allow others to view your profile"
          defaultChecked
        />
        <ToggleSetting
          label="Show Online Status"
          description="Let friends see when you're online"
          defaultChecked
        />
        <ToggleSetting
          label="Show Match History"
          description="Display recent matches on your profile"
          defaultChecked
        />
        <ToggleSetting
          label="Allow Friend Requests"
          description="Anyone can send you friend requests"
          defaultChecked
        />
        <ToggleSetting
          label="Two-Factor Authentication"
          description="Add an extra layer of security"
        />
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <button className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors group">
          <div className="text-left">
            <div className="text-sm font-medium text-foreground">
              Blocked Users
            </div>
            <div className="text-xs text-muted-foreground">
              Manage blocked accounts
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        </button>
      </div>
    </div>
  )
}

export default PrivacySection
