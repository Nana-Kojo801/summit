import { Bell } from "lucide-react"
import ToggleSetting from "./toggle-setting"

const NotificationsSection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-accent/10">
          <Bell className="h-5 w-5 text-accent" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Notifications
        </h2>
      </div>
      <div className="space-y-4">
        <ToggleSetting
          label="Push Notifications"
          description="Receive push notifications on this device"
          defaultChecked
        />
        <ToggleSetting
          label="Email Notifications"
          description="Get updates via email"
          defaultChecked
        />
        <ToggleSetting
          label="Friend Requests"
          description="Notify when someone sends a friend request"
          defaultChecked
        />
        <ToggleSetting
          label="Match Invites"
          description="Get notified about game invitations"
          defaultChecked
        />
        <ToggleSetting
          label="Daily Challenge"
          description="Daily reminder for challenges"
          defaultChecked
        />
        <ToggleSetting
          label="Achievements"
          description="Celebrate when you unlock achievements"
          defaultChecked
        />
        <ToggleSetting
          label="Leaderboard Updates"
          description="Weekly leaderboard position changes"
        />
      </div>
    </div>
  )
}

export default NotificationsSection
