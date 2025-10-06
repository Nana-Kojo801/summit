import { Link } from "@tanstack/react-router"
import { Swords } from "lucide-react"

function MatchItem({ opponent, result, score, eloChange, timeAgo }: any) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
      <div
        className={`h-2 w-2 rounded-full ${result === 'win' ? 'bg-chart-3' : 'bg-destructive'}`}
      />
      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-border">
        <span className="text-xs font-bold text-foreground">
          {opponent
            .split(' ')
            .map((n: string) => n[0])
            .join('')}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-foreground">
          vs {opponent}
        </div>
        <div className="text-xs text-muted-foreground">{timeAgo}</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-semibold text-foreground">{score}</div>
        <div
          className={`text-xs font-semibold ${eloChange > 0 ? 'text-chart-3' : 'text-destructive'}`}
        >
          {eloChange > 0 ? '+' : ''}
          {eloChange}
        </div>
      </div>
    </div>
  )
}

const RecentMatches = () => {
  return (
    <div className="bg-card border border-border rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Swords className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-lg lg:text-xl font-bold text-foreground">
            Recent Matches
          </h2>
        </div>
        <Link
          to="/app/history"
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-2">
        <MatchItem
          opponent="Sarah Kim"
          result="win"
          score="10 - 7"
          eloChange={+12}
          timeAgo="2 hours ago"
        />
        <MatchItem
          opponent="Mike Ross"
          result="loss"
          score="6 - 10"
          eloChange={-8}
          timeAgo="5 hours ago"
        />
        <MatchItem
          opponent="Emma Stone"
          result="win"
          score="10 - 4"
          eloChange={+15}
          timeAgo="1 day ago"
        />
      </div>
    </div>
  )
}

export default RecentMatches
