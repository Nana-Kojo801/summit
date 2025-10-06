import { Link } from '@tanstack/react-router'
import { Trophy, ChevronRight, Medal } from 'lucide-react'

function LeaderboardItem({ rank, name, elo, isCurrentUser }: any) {
  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Medal className="h-5 w-5 text-chart-4" />
    if (rank === 2) return <Medal className="h-5 w-5 text-muted-foreground" />
    if (rank === 3) return <Medal className="h-5 w-5 text-destructive" />
    return (
      <span className="text-sm font-semibold text-muted-foreground">
        #{rank}
      </span>
    )
  }

  return (
    <div
      className={`flex items-center gap-2.5 p-2.5 rounded-lg ${isCurrentUser ? 'bg-primary/10 border border-primary/30' : 'bg-muted/50'} transition-colors`}
    >
      <div className="w-7 flex items-center justify-center">
        {getMedalIcon(rank)}
      </div>
      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-border">
        <span className="text-xs font-bold text-foreground">
          {name
            .split(' ')
            .map((n: string) => n[0])
            .join('')}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-foreground truncate">
          {name}{' '}
          {isCurrentUser && (
            <span className="text-primary font-normal">(You)</span>
          )}
        </div>
      </div>
      <div className="text-sm font-semibold text-muted-foreground">
        {elo.toLocaleString()}
      </div>
    </div>
  )
}

const LeaderboardPreview = () => {
  return (
    <div className="bg-card border border-border rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 rounded-lg bg-chart-4/10">
            <Trophy className="h-5 w-5 text-chart-4" />
          </div>
          <h2 className="text-lg lg:text-xl font-bold text-foreground">
            Top Players
          </h2>
        </div>
        <Link
          to="/app/leaderboard"
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-2">
        <LeaderboardItem
          rank={1}
          name="Alex Chen"
          elo={2145}
          isCurrentUser={false}
        />
        <LeaderboardItem
          rank={2}
          name="Sarah Kim"
          elo={2089}
          isCurrentUser={false}
        />
        <LeaderboardItem
          rank={3}
          name="John Doe"
          elo={1845}
          isCurrentUser={true}
        />
        <LeaderboardItem
          rank={4}
          name="Mike Ross"
          elo={1802}
          isCurrentUser={false}
        />
        <LeaderboardItem
          rank={5}
          name="Emma Stone"
          elo={1756}
          isCurrentUser={false}
        />
      </div>

      <Link
        to="/app/leaderboard"
        className="flex items-center justify-center gap-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors mt-4 group"
      >
        View Full Leaderboard
        <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  )
}

export default LeaderboardPreview
