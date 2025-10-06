import { Trophy, Users, Check, XIcon } from 'lucide-react'

export function RequestCard({
  username,
  avatar,
  elo,
  mutualFriends,
  sentDate,
}: any) {
  return (
    <div className="bg-card border border-border rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4">
      <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4 mb-2.5 sm:mb-3">
        <div className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full bg-primary flex items-center justify-center text-white text-xs sm:text-sm font-semibold flex-shrink-0">
          {avatar}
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
            {mutualFriends > 0 && (
              <div className="flex items-center gap-1">
                <Users className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                <span>{mutualFriends} mutual</span>
              </div>
            )}
            <span>{sentDate}</span>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>Accept</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg border border-border text-foreground text-xs sm:text-sm font-semibold hover:border-destructive hover:text-destructive hover:bg-destructive/5 transition-colors">
          <XIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>Decline</span>
        </button>
      </div>
    </div>
  )
}
