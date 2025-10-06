import { Trophy, Clock, Gamepad2, MoreVertical, Mail } from 'lucide-react'

export default function FriendCard({
  username,
  avatar,
  elo,
  status,
  lastSeen,
  gamesPlayed,
  onMessage,
}: any) {
  const getStatusColor = () =>
    status === 'online'
      ? 'bg-chart-3'
      : status === 'ingame'
        ? 'bg-primary'
        : 'bg-muted-foreground'
  const getStatusText = () =>
    status === 'online' ? 'Online' : status === 'ingame' ? 'In Game' : 'Offline'

  return (
    <div className="bg-card border border-border rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
        <div className="relative flex-shrink-0">
          <div className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full bg-primary flex items-center justify-center text-white text-xs sm:text-sm font-semibold">
            {avatar}
          </div>
          <div
            className={`absolute bottom-0 right-0 h-2.5 w-2.5 sm:h-3 sm:w-3 lg:h-4 lg:w-4 rounded-full border-2 border-card ${getStatusColor()}`}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm sm:text-base text-foreground truncate mb-0.5 sm:mb-1">
            {username}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[10px] sm:text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Trophy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>{elo.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>{lastSeen}</span>
            </div>
            <div className="hidden sm:flex items-center gap-1">
              <Gamepad2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>{gamesPlayed} games</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <span
            className={`hidden sm:inline-block text-xs font-medium px-2 py-1 rounded-full ${status === 'online' ? 'bg-chart-3/10 text-chart-3' : status === 'ingame' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}
          >
            {getStatusText()}
          </span>
          <button className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors">
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
      <div className="flex gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-border">
        <button className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs sm:text-sm font-medium hover:bg-primary/20 transition-colors">
          <Gamepad2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>Challenge</span>
        </button>
        <button
          onClick={onMessage}
          className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-lg bg-muted text-foreground text-xs sm:text-sm font-medium hover:bg-muted/70 transition-colors"
        >
          <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>Message</span>
        </button>
      </div>
    </div>
  )
}
