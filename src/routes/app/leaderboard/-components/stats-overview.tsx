import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react'

const StatsOverview = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded bg-chart-3/10">
            <Users className="h-4 w-4 text-chart-3" />
          </div>
          <span className="text-xs text-muted-foreground">Total Players</span>
        </div>
        <span className="text-xl sm:text-2xl font-bold text-foreground">
          12,456
        </span>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded bg-chart-4/10">
            <Trophy className="h-4 w-4 text-chart-4" />
          </div>
          <span className="text-xs text-muted-foreground">Your Rank</span>
        </div>
        <span className="text-xl sm:text-2xl font-bold text-foreground">
          #342
        </span>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded bg-primary/10">
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <span className="text-xs text-muted-foreground">Your ELO</span>
        </div>
        <span className="text-xl sm:text-2xl font-bold text-foreground">
          1,845
        </span>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded bg-chart-3/10">
            <Calendar className="h-4 w-4 text-chart-3" />
          </div>
          <span className="text-xs text-muted-foreground">This Week</span>
        </div>
        <span className="text-xl sm:text-2xl font-bold text-chart-3">+28</span>
      </div>
    </div>
  )
}

export default StatsOverview
