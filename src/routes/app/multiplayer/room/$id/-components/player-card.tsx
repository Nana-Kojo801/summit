import { Users, Crown, Check, X } from "lucide-react"

export default function PlayerCard({
  username,
  avatar,
  isHost,
  isReady,
  isEmpty = false,
  isCurrentUser = false,
}: {
  username: string
  avatar: string
  isHost: boolean
  isReady: boolean
  isEmpty?: boolean
  isCurrentUser?: boolean
}) {
  return (
    <div
      className={`bg-card border rounded-lg lg:rounded-2xl p-3 sm:p-4 transition-colors ${
        isEmpty
          ? 'border-dashed border-border'
          : isCurrentUser
            ? 'border-primary bg-primary/5'
            : 'border-border'
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Avatar */}
        <div
          className={`relative h-12 w-12 sm:h-14 sm:w-14 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold flex-shrink-0 ${
            isEmpty
              ? 'bg-muted border-2 border-dashed border-border'
              : 'bg-primary'
          }`}
        >
          {isEmpty ? (
            <Users className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
          ) : (
            avatar
          )}
          {isHost && !isEmpty && (
            <div className="absolute -top-1 -right-1 p-0.5 sm:p-1 rounded-full bg-chart-4 border-2 border-card">
              <Crown className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-sm sm:text-base truncate ${
              isEmpty ? 'text-muted-foreground' : 'text-foreground'
            }`}
          >
            {username}
            {isCurrentUser && !isEmpty && (
              <span className="text-primary ml-1">(You)</span>
            )}
          </h3>
          {!isEmpty && (
            <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
              {isHost && (
                <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full bg-chart-4/10 text-chart-4 font-medium">
                  Host
                </span>
              )}
              {isReady ? (
                <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full bg-chart-3/10 text-chart-3 font-medium flex items-center gap-0.5 sm:gap-1">
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  Ready
                </span>
              ) : (
                <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
                  Not Ready
                </span>
              )}
            </div>
          )}
        </div>

        {/* Kick Button (Host Only) */}
        {isHost && !isEmpty && !isCurrentUser && (
          <button className="p-1.5 sm:p-2 hover:bg-destructive/10 rounded-lg transition-colors group">
            <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground group-hover:text-destructive" />
          </button>
        )}
      </div>
    </div>
  )
}
