import { Crown, Medal, TrendingUp, TrendingDown, Minus, Trophy, Flame, Award } from "lucide-react"

export default function LeaderboardCard({
    rank,
    username,
    elo,
    change,
    streak,
    gamesWon,
    avatar,
    isCurrentUser = false,
  }: {
    rank: number
    username: string
    elo: number
    change: number
    streak: number
    gamesWon: number
    avatar: string
    isCurrentUser?: boolean
  }) {
    const getRankIcon = () => {
      if (rank === 1)
        return (
          <Crown className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-chart-4" />
        )
      if (rank === 2)
        return (
          <Medal className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-muted-foreground" />
        )
      if (rank === 3)
        return (
          <Medal className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-[#CD7F32]" />
        )
      return (
        <span className="text-base sm:text-lg lg:text-xl font-bold text-muted-foreground">
          #{rank}
        </span>
      )
    }

    const getChangeIcon = () => {
      if (change > 0)
        return <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-chart-3" />
      if (change < 0)
        return (
          <TrendingDown className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-destructive" />
        )
      return (
        <Minus className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-muted-foreground" />
      )
    }

    const getChangeColor = () => {
      if (change > 0) return 'text-chart-3'
      if (change < 0) return 'text-destructive'
      return 'text-muted-foreground'
    }

    return (
      <div
        className={`bg-card border rounded-lg sm:rounded-xl lg:rounded-2xl p-2.5 sm:p-3 lg:p-4 transition-all ${
          isCurrentUser
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/30'
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
          {/* Rank */}
          <div className="w-10 sm:w-12 lg:w-14 flex items-center justify-center flex-shrink-0">
            {getRankIcon()}
          </div>

          {/* Avatar */}
          <div
            className={`h-9 w-9 sm:h-10 sm:w-10 lg:h-12 lg:w-12 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-semibold flex-shrink-0 ${
              rank === 1
                ? 'bg-chart-4'
                : rank === 2
                  ? 'bg-muted-foreground'
                  : rank === 3
                    ? 'bg-[#CD7F32]'
                    : 'bg-primary'
            }`}
          >
            {avatar}
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
              <h3 className="font-semibold text-sm sm:text-base text-foreground truncate">
                {username}
                {isCurrentUser && (
                  <span className="text-primary ml-1">(You)</span>
                )}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[10px] sm:text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Trophy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                <span>{elo.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                {getChangeIcon()}
                <span className={getChangeColor()}>
                  {change > 0 ? '+' : ''}
                  {change}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-destructive" />
                <span>{streak}</span>
              </div>
              <div className="hidden lg:flex items-center gap-1">
                <Award className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-chart-4" />
                <span>{gamesWon}</span>
              </div>
            </div>
          </div>

          {/* Mobile Stats */}
          <div className="flex sm:hidden flex-col items-end gap-0.5 sm:gap-1 flex-shrink-0">
            <span className="text-[10px] sm:text-xs font-semibold text-foreground">
              {elo.toLocaleString()}
            </span>
            <div className="flex items-center gap-1">
              {getChangeIcon()}
              <span
                className={`text-[10px] sm:text-xs font-medium ${getChangeColor()}`}
              >
                {change > 0 ? '+' : ''}
                {Math.abs(change)}
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }