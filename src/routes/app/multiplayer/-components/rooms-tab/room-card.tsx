import { Trophy, Users, Lock, Clock } from "lucide-react";

export default function RoomCard({
  host,
  hostElo,
  players,
  maxPlayers,
  mode,
  isPrivate,
}: any) {
  return (
    <div className="bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-primary/50 transition-all">
      <div className="flex items-start sm:items-center gap-3 sm:gap-4">
        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
          {host
            .split(' ')
            .map((n: string) => n[0])
            .join('')}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-sm sm:text-base text-foreground truncate">
              {host}'s Room
            </h3>
            {isPrivate && (
              <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Trophy className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>{hostElo.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>
                {players}/{maxPlayers}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>{mode}</span>
            </div>
          </div>
        </div>
        <button className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-all whitespace-nowrap flex-shrink-0">
          Join
        </button>
      </div>
    </div>
  )
}
