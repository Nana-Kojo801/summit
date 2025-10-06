import { Trophy, Users, UserPlus } from "lucide-react";

export default function SuggestionCard({ username, avatar, elo, mutualFriends, reason }: any) {
  return (
    <div className="bg-card border border-border rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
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
            <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] font-medium">
              {reason}
            </span>
          </div>
        </div>
        <button className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors flex-shrink-0">
          <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>
    </div>
  )
}