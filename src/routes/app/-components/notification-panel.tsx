import { Bell, X } from 'lucide-react'
import React from 'react'

const NotificationPanel = ({
  setNotificationsOpen,
}: {
  setNotificationsOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={() => setNotificationsOpen(false)}
      />

      {/* Notifications Panel */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-96 bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Notifications</h3>
          </div>
          <button
            onClick={() => setNotificationsOpen(false)}
            className="p-2 hover:bg-muted rounded-lg transition-all"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          <NotificationItem
            avatar="MS"
            title="New challenge from Mike Smith"
            time="2 min ago"
            unread
          />
          <NotificationItem
            avatar="🏆"
            title="You've unlocked: Speed Demon"
            time="1 hour ago"
            unread
          />
          <NotificationItem
            avatar="📊"
            title="Weekly stats are ready"
            time="3 hours ago"
          />
          <NotificationItem
            avatar="JK"
            title="Jane Kim sent you a friend request"
            time="5 hours ago"
          />
          <NotificationItem
            avatar="🎮"
            title="Your daily challenge is ready!"
            time="Yesterday"
          />
          <NotificationItem
            avatar="TR"
            title="Tom Ross wants to play"
            time="Yesterday"
          />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <button className="w-full px-4 py-2 rounded-lg bg-muted text-foreground text-sm font-medium hover:bg-muted/70 transition-all">
            Mark all as read
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotificationPanel

function NotificationItem({
  avatar,
  title,
  time,
  unread,
}: {
  avatar: string
  title: string
  time: string
  unread?: boolean
}) {
  return (
    <div
      className={`p-4 hover:bg-muted transition-colors cursor-pointer ${unread ? 'bg-primary/5' : ''}`}
    >
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
          {avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-foreground font-medium">{title}</p>
          <p className="text-xs text-muted-foreground mt-1">{time}</p>
        </div>
        {unread && (
          <div className="h-2 w-2 bg-primary rounded-full flex-shrink-0 mt-2" />
        )}
      </div>
    </div>
  )
}
